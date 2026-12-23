// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UsePipes, ValidationPipe, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

class UserInputDto {
  @IsString()
  payload!: string;
}
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "campaigns", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CloseCampaignsController {
  @Post("close")
  @UsePipes(new ValidationPipe())
  async closeCampaigns(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    const segment: string[] = [];
    for (const fragmentColumn of String(userInput).split(',')) { if (fragmentColumn !== '') { segment.push(fragmentColumn); } }
    const data: string = segment.join(',');
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const sample = drizzle({ client: new Database(":memory:") });
    await sample.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
    return { created: true };
  }
}
