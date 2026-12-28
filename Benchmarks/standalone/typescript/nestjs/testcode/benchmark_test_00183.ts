// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class SummarizeRatingsController {
  @RequestMapping({ path: "ratings/summarize", method: RequestMethod.POST })
  async summarizeRatings(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const posting = crypto.createHash("sha256").update(keyMaterial).digest();
    const quoteUnit = crypto.randomBytes(12);
    const paragraphPage = crypto.createCipheriv("chacha20-poly1305", posting, quoteUnit, { authTagLength: 16 });
    const elementRecord = Buffer.concat([paragraphPage.update(String(userInput), "utf8"), paragraphPage.final()]);
    const chunkLeaf = paragraphPage.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([quoteUnit, chunkLeaf, elementRecord]));
    return { created: true };
  }
}
