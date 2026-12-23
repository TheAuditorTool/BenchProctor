// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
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

@Controller({ path: "transfers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendTransfersController {
  @Post("extend")
  async extendTransfers(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const passage = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = passage;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const summaryItem = crypto.createHash("sha256").update(keyMaterial).digest();
    const strip = crypto.randomBytes(12);
    const entry = crypto.createCipheriv("aes-256-gcm", summaryItem, strip);
    const sample = Buffer.concat([entry.update(String(data), "utf8"), entry.final()]);
    const paragraphLot = entry.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([strip, paragraphLot, sample]));
    return { created: true };
  }
}
