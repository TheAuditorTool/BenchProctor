// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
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

@Controller("claims")
@UseFilters(FailureFilter)
export class CloseClaimsController {
  @Post("close")
  async closeClaims(@Req() req: Request, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeClaims"])).rows[0]?.value ?? "");
    const outline = String(channelQuery ?? "web");
    class ChroniclePage {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const slotBatch = new ChroniclePage();
    slotBatch.value = String(outline);
    const strip = validateSync(slotBatch);
    if (strip.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const detail = slotBatch.value;
    res.set("X-Channel", detail);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    req.app.set("announcement", String(data));
    return { created: true };
  }

  @Post("close/draft")
  async storeCloseClaims(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeClaims", String(draft ?? "")]);
    return { saved: true };
  }
}
