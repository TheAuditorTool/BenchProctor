// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller()
@UseFilters(FailureFilter)
export class RescheduleReviewsController {
  @RequestMapping({ path: "reviews/reschedule", method: RequestMethod.POST })
  async rescheduleReviews(@Req() req: Request, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleReviews"])).rows[0]?.value ?? "");
    const detail = String(channelQuery ?? "web");
    class ChronicleSlip {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const passageField = new ChronicleSlip();
    passageField.value = String(detail);
    const chunk = validateSync(passageField);
    if (chunk.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const text = passageField.value;
    res.set("X-Channel", text);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.app.set("announcement", String(data));
    return { created: true };
  }

  @RequestMapping({ path: "reviews/reschedule/draft", method: RequestMethod.POST })
  async storeRescheduleReviews(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleReviews", String(draft ?? "")]);
    return { saved: true };
  }
}
