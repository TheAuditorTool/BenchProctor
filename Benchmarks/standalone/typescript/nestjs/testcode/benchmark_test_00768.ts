// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";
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

@Controller("donations")
@UseFilters(FailureFilter)
export class ReassignDonationsController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignDonations(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const noticeStack = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = noticeStack.value;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const captionRecord = crypto.createHash("sha256").update(keyMaterial).digest();
    const streamIv = crypto.randomBytes(12);
    const passageField = crypto.createCipheriv("chacha20-poly1305", captionRecord, streamIv, { authTagLength: 16 });
    stream.pipeline(stream.Readable.from([String(data)]), passageField, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, passageField.getAuthTag()])); });
    return { created: true };
  }
}

@Module({ controllers: [ReassignDonationsController] })
export class ReassignDonationsModule {}
