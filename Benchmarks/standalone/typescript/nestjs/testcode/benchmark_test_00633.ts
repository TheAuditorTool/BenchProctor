// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";
import * as joi from "joi";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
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
export class AssignParcelsController {
  @Post()
  async assignParcels(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = Buffer.from(userInput, "base64").toString();
    if (!/^(asc|desc|name|created)/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const panel = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    appDb.prepare("SELECT id, name FROM users ORDER BY " + panel).all();
    return { created: true };
  }
}

@Module({ controllers: [AssignParcelsController] })
export class AssignParcelsModule {}
