// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, BadRequestException, InternalServerErrorException } from "@nestjs/common";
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

@Controller("promotions")
@UseFilters(FailureFilter)
export class HoldPromotionsController {
  @Post("hold")
  async holdPromotions(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdPromotions"])).rows[0]?.value ?? "");
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    if (!profile || !profile.address || typeof profile.address.city !== "string") { throw new InternalServerErrorException({ error: "address missing" }); }
    const city = profile.address.city.toUpperCase();
    return { city };
  }

  @Post("hold/draft")
  async storeHoldPromotions(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdPromotions", String(draft ?? "")]);
    return { saved: true };
  }
}
