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
export class NotifyLessonsController {
  @Post()
  async notifyLessons(@Headers("origin") origin: string): Promise<unknown> {
    const userInput = origin || "";
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const page = crypto.createHash("sha256").update(keyMaterial).digest();
    stream.Readable.from([String(userInput)]).pipe(crypto.createCipheriv("aes-256-ecb", page, null)).pipe(fs.createWriteStream("/var/data/cipher.bin"));
    return { created: true };
  }
}

@Module({ controllers: [NotifyLessonsController] })
export class NotifyLessonsModule {}
