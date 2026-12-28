// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { createClient } from "redis";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("coupons")
@UseFilters(FailureFilter)
export class PinCouponsController {
  @Post("pin")
  async pinCoupons(@Headers("authorization") auth: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const extent = String(archivedQuery ?? "false");
    const tileUnit = ["true", "1", "yes", "on"].includes(String(extent).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", tileUnit);
    const sample = String(userInput);
    const topic = Object.freeze({ payload: sample, size: Buffer.byteLength(sample) });
    if (topic.size > 1048576) { throw new RangeError("payload too large"); }
    const data = topic.payload;
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:display-name", 900, String(data));
    return { created: true };
  }
}
