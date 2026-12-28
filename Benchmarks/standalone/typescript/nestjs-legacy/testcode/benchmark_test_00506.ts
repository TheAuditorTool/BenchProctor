// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ListPortfoliosController {
  @Post()
  async listPortfolios(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const note = String(userInput);
    const textField = Object.freeze({ payload: note, size: Buffer.byteLength(note) });
    if (textField.size > 1048576) { throw new RangeError("payload too large"); }
    const data = textField.payload;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const entry = crypto.createHash("sha256").update(keyMaterial).digest();
    const pagePart = crypto.randomBytes(12);
    const outlineEntry = crypto.createCipheriv("chacha20-poly1305", entry, pagePart, { authTagLength: 16 });
    const summaryExtent = Buffer.concat([outlineEntry.update(String(data), "utf8"), outlineEntry.final()]);
    const entryTile = outlineEntry.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([pagePart, entryTile, summaryExtent]));
    return { created: true };
  }
}

@Module({ controllers: [ListPortfoliosController] })
export class ListPortfoliosModule {}
