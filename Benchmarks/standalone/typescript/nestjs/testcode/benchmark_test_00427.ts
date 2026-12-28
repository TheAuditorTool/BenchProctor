// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "memberships", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CancelMembershipsController {
  @Post("cancel")
  async cancelMemberships(@Cookies("session_token") cookieToken: string, @Query("city") cityQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    function composeBlock(fragment: string): string { return fragment.normalize("NFC"); }
    const data: string = composeBlock(userInput);
    const subjectCard = String(cityQuery ?? "none");
    const listing = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    const phrase = await listing.select("id", "name").from("users").whereRaw("name = ?", [subjectCard]);
    res.set("X-City", Object.keys(phrase ?? {}).length > 0 ? "listed" : "new");
    await listing.select("id", "name").from("users").whereRaw("name = '" + data + "'");
    return { created: true };
  }
}
