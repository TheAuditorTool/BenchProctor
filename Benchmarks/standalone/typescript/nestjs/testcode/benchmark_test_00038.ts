// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class UnlockCarriersController {
  @Post()
  async unlockCarriers(@Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockCarriers"])).rows[0]?.value ?? "");
    const subject = String(headlineQuery ?? "");
    if (subject) {
      return nunjucks.renderString('<p class="note">{{ note }}</p>', { note: subject });
    }
    const draftItem: string[] = [];
    for (const cell of String(userInput).split(',')) { if (cell !== '') { draftItem.push(cell); } }
    const data: string = draftItem.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }

  @Post("draft")
  async storeUnlockCarriers(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockCarriers", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [UnlockCarriersController] })
export class UnlockCarriersModule {}
