// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SummarizePartnersController {
  @RequestMapping({ path: "partners/summarize", method: RequestMethod.POST })
  async summarizePartners(@Headers("authorization") auth: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const tile = String(archivedQuery ?? "false");
    const slotGroup = ["true", "1", "yes", "on"].includes(String(tile).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", slotGroup);
    const record = String(userInput);
    const sample = Object.freeze({ payload: record, size: Buffer.byteLength(record) });
    if (sample.size > 1048576) { throw new RangeError("payload too large"); }
    const data = sample.payload;
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:display-name", 900, String(data));
    return { created: true };
  }
}
