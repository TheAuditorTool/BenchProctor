// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("products")
@UseFilters(FailureFilter)
export class NotifyProductsController {
  @RequestMapping({ path: "notify/:id", method: RequestMethod.POST })
  async notifyProducts(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const chunk = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    const streamIv = crypto.randomBytes(8);
    stream.pipeline(stream.Readable.from([String(userInput)]), crypto.createCipheriv("des-ede3-cbc", chunk, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", streamIv); });
    return { created: true };
  }
}

@Module({ controllers: [NotifyProductsController] })
export class NotifyProductsModule {}
