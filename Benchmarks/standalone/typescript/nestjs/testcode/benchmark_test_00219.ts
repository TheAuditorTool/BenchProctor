// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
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
export class SummarizePromotionsController {
  @Post("summarize")
  async summarizePromotions(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const quote = String(userInput);
    const partLine = Object.freeze({ payload: quote, size: Buffer.byteLength(quote) });
    if (partLine.size > 1048576) { throw new RangeError("payload too large"); }
    const data = partLine.payload;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const listing = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    crypto.createCipheriv("des-ede3-ecb", listing, null).update(String(data));
    return { created: true };
  }
}
