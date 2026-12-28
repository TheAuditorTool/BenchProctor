// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataSource } from "typeorm";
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
export class RescheduleGrantsController {
  @RequestMapping({ path: "grants/reschedule", method: RequestMethod.POST })
  async rescheduleGrants(@Cookies("session_token") cookieToken: string, @Query("city") cityQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    function recastLot(sentence: string): string { return sentence.normalize("NFC"); }
    const data: string = recastLot(userInput);
    const fragmentPart = String(cityQuery ?? "none");
    const phrase = new DataSource({ type: "better-sqlite3", database: ":memory:" });
    await phrase.initialize();
    const listing = await phrase.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: fragmentPart }).getRawMany();
    res.set("X-City", Object.keys(listing ?? {}).length > 0 ? "listed" : "new");
    const element = '"' + String(data).replace(/"/g, '""') + '"';
    await phrase.createQueryBuilder().select("u.id").from("users", "u").orderBy(element).getRawMany();
    return { created: true };
  }
}
