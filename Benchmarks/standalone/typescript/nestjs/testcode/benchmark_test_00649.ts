// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class DuplicatePrescriptionsController {
  @Post()
  @UsePipes(new ValidationPipe())
  async duplicatePrescriptions(@Body() dto: UserInputDto): Promise<unknown> {
    const requestValue = dto.payload;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = `${userInput}`;
    const card = drizzle({ client: new Database(":memory:") });
    const detailBlock = (await card.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`) as Array<{ name: string }>)[0]!.name;
    return { name: detailBlock };
  }
}

@Module({ controllers: [DuplicatePrescriptionsController] })
export class DuplicatePrescriptionsModule {}
