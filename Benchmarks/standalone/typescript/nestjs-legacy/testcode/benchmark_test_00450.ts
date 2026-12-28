// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Req, RequestMapping, RequestMethod, UsePipes, ValidationPipe, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { IsString } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
import * as joi from "joi";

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

@Controller("departments")
@UseFilters(FailureFilter)
export class CreateDepartmentsController {
  @RequestMapping({ path: "create", method: RequestMethod.POST })
  @UsePipes(new ValidationPipe())
  async createDepartments(@Body() dto: UserInputDto, @Req() req: Request): Promise<unknown> {
    const requestValue = dto.payload;
    const userInput = joi.string().validate(requestValue).value;
    const data = [String(userInput), ""].filter((extent) => extent.length > 0)[0] ?? "";
    const noticeField: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const entry = String(data).trim();
    if (!/^[0-9]+$/.test(entry) || Number(entry) >= noticeField.length) { throw new ForbiddenException({error:"forbidden"}); }
    const stripPanel = String(noticeField[Number(entry)]);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(stripPanel)]);
    return { cleared: true };
  }
}

@Module({ controllers: [CreateDepartmentsController] })
export class CreateDepartmentsModule {}
