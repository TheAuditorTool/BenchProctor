// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class DuplicateEstimatesController {
  @Post()
  async duplicateEstimates(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const posting = userInput;
    const data = (posting && posting.length > 0) ? posting : 'default';
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
    const titleRecord = crypto.randomBytes(12);
    const cell = crypto.createCipheriv("chacha20-poly1305", blockKey, titleRecord, { authTagLength: 16 });
    stream.Readable.from([String(data)]).pipe(cell).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([titleRecord, cell.getAuthTag()])));
    return { created: true };
  }
}

@Module({ controllers: [DuplicateEstimatesController] })
export class DuplicateEstimatesModule {}
