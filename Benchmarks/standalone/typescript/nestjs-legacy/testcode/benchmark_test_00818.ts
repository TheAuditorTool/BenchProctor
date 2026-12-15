// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UsePipes, ValidationPipe } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller({ path: "plans", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ResumePlansController {
  @Post("resume")
  @UsePipes(new ValidationPipe())
  async resumePlans(@Body() dto: UserInputDto): Promise<unknown> {
    const userInput = dto.payload;
    const data = nodeUtil.format("%s", userInput);
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
    return { created: true };
  }
}
