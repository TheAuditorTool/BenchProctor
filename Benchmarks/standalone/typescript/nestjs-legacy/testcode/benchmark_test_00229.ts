// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class PinExpensesController {
  @RequestMapping({ path: "expenses/pin", method: RequestMethod.POST })
  async pinExpenses(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const note = crypto.createHash("sha256").update(keyMaterial).digest();
    const streamIv = crypto.randomBytes(12);
    const pageRecord = crypto.createCipheriv("chacha20-poly1305", note, streamIv, { authTagLength: 16 });
    stream.pipeline(stream.Readable.from([String(data)]), pageRecord, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, pageRecord.getAuthTag()])); });
    return { created: true };
  }
}
