// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "facilities", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class MergeFacilitiesController {
  @Post("merge")
  async mergeFacilities(@Headers("origin") origin: string): Promise<unknown> {
    const userInput = origin || "";
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const column = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
    const rowLine = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
    const field = crypto.randomBytes(16);
    const panel = crypto.createCipheriv("aes-256-cbc", column, field);
    stream.Readable.from([String(userInput)]).pipe(panel).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([field, crypto.createHmac("sha256", rowLine).update(Buffer.concat([field, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
    return { created: true };
  }
}
