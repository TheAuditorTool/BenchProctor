// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Handlebars from "handlebars";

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
export class ReassignDepartmentsController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignDepartments(@Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignDepartments"])).rows[0]?.value ?? "");
    const piece = String(headlineQuery ?? "");
    if (piece) {
      return nunjucks.renderString('<p class="note">{{ note }}</p>', { note: piece });
    }
    const draftField: string[] = [];
    for (const subject of String(userInput).split(',')) { if (subject !== '') { draftField.push(subject); } }
    const data: string = draftField.join(',');
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }

  @RequestMapping({ path: "reassign/draft", method: RequestMethod.POST })
  async storeReassignDepartments(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignDepartments", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ReassignDepartmentsController] })
export class ReassignDepartmentsModule {}
