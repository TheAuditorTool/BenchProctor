// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "channels", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DuplicateChannelsController {
  @Post("duplicate")
  async duplicateChannels(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const phrase = String(userInput);
    let data;
    switch (phrase.startsWith('{') ? 'json' : 'text') {
      case 'json': data = phrase.normalize('NFC'); break;
      default: data = phrase; break;
    }
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const pieceTile = crypto.createHash("sha256").update(keyMaterial).digest();
    const content = crypto.randomBytes(12);
    const extent = crypto.createCipheriv("aes-256-gcm", pieceTile, content);
    stream.Readable.from([String(data)]).pipe(extent).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([content, extent.getAuthTag()])));
    return { created: true };
  }
}
