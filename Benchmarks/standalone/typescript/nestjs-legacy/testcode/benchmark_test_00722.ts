// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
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

@Controller("reviews")
@UseFilters(FailureFilter)
export class PauseReviewsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseReviews(@Res() res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseReviews"])).rows[0]?.value ?? "");
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const columnCard = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const snapshotSlip = columnCard.get(String(data));
    if (snapshotSlip === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.status(302).set("Location", String(snapshotSlip)).end(); return;
  }

  @RequestMapping({ path: "pause/draft", method: RequestMethod.POST })
  async storePauseReviews(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseReviews", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [PauseReviewsController] })
export class PauseReviewsModule {}
