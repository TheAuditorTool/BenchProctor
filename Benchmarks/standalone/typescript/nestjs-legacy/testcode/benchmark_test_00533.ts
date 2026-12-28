// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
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

@Controller("channels")
@UseFilters(FailureFilter)
export class TransferChannelsController {
  @Post("transfer")
  async transferChannels(@Cookies("session_token") cookieToken: string, @Query("team") teamQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    const extent = String(teamQuery ?? "none");
    const tileBlock = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    const remark = await tileBlock.select("id", "name").from("users").whereRaw("name = ?", [extent]);
    res.set("X-Team", Object.keys(remark ?? {}).length > 0 ? "listed" : "new");
    await tileBlock.select("id", "name").from("users").whereRaw("name = '" + data + "'");
    return { created: true };
  }
}
