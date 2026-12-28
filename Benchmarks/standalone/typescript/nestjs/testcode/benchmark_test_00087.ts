// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "terms", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CancelTermsController {
  @Post("cancel")
  async cancelTerms(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const [data] = String(userInput).split(',');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const panelRecord = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
    const pageTile = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
    const segmentExtent = crypto.randomBytes(16);
    const recordPage = crypto.createCipheriv("aes-256-cbc", panelRecord, segmentExtent);
    stream.Readable.from([String(data)]).pipe(recordPage).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([segmentExtent, crypto.createHmac("sha256", pageTile).update(Buffer.concat([segmentExtent, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
    return { created: true };
  }
}
