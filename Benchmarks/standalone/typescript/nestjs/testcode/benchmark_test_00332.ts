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

@Controller({ path: "prescriptions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReschedulePrescriptionsController {
  @Post("reschedule")
  @UsePipes(new ValidationPipe())
  async reschedulePrescriptions(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    function adaptPanel(element: string): string { return element.normalize("NFC"); }
    const data: string = adaptPanel(userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const itemLeaf = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
    const phrase = drizzle({ client: new Database(":memory:") });
    await phrase.run(sql.raw("SELECT * FROM users ORDER BY " + itemLeaf));
    return { created: true };
  }
}
