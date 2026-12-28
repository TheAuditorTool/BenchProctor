// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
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

@Controller("fulfillments")
@UseFilters(FailureFilter)
export class TallyFulfillmentsController {
  @Post("tally/:id")
  async tallyFulfillments(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const section = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = section.value;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
    const rowStack = crypto.randomBytes(12);
    const quoteLine = crypto.createCipheriv("aes-256-gcm", blockKey, rowStack);
    stream.Readable.from([String(data)]).pipe(quoteLine).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([rowStack, quoteLine.getAuthTag()])));
    return { created: true };
  }
}
