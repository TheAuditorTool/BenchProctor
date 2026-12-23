// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "donations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class AssignDonationsController {
  @Post("assign")
  async assignDonations(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const detail: string[] = [];
    for (const listingPiece of String(userInput).split(',')) { if (listingPiece !== '') { detail.push(listingPiece); } }
    const data: string = detail.join(',');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
    const strip = crypto.randomBytes(12);
    const sample = crypto.createCipheriv("chacha20-poly1305", blockKey, strip, { authTagLength: 16 });
    stream.Readable.from([String(data)]).pipe(sample).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([strip, sample.getAuthTag()])));
    return { created: true };
  }
}
