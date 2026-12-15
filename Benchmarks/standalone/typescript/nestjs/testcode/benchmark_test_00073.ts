// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "courses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveCoursesController {
  @Post("reserve")
  async reserveCourses(@Res() res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reserveCourses"])).rows[0]?.value ?? "");
    const data = userInput != null ? userInput : '';
    const destinations = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const processed = destinations.get(String(data));
    if (processed === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return res.redirect(303, String(processed));
  }

  @Post("reserve/draft")
  async storeReserveCourses(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reserveCourses", String(draft ?? "")]);
    return { saved: true };
  }
}
