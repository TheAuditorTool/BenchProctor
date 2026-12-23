// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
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

@Controller("vouchers")
@UseFilters(FailureFilter)
export class MergeVouchersController {
  @Post("merge")
  async mergeVouchers(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const detail: string[] = [];
    for (const stripLine of String(userInput).split(',')) { if (stripLine !== '') { detail.push(stripLine); } }
    const data: string = detail.join(',');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const passage = crypto.createHash("sha256").update(keyMaterial).digest();
    const sample = crypto.randomBytes(12);
    const posting = crypto.createCipheriv("chacha20-poly1305", passage, sample, { authTagLength: 16 });
    const phraseItem = Buffer.concat([posting.update(String(data), "utf8"), posting.final()]);
    const note = posting.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([sample, note, phraseItem]));
    return { created: true };
  }
}
