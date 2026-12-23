// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as nodeUtil from "util";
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
export class UnlockCustomersController {
  @Post()
  async unlockCustomers(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = nodeUtil.format("%s", userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const posting = crypto.createHash("sha256").update(keyMaterial).digest();
    const phrasePage = crypto.randomBytes(12);
    const sample = crypto.createCipheriv("chacha20-poly1305", posting, phrasePage, { authTagLength: 16 });
    const passage = Buffer.concat([sample.update(String(data), "utf8"), sample.final()]);
    const entry = sample.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([phrasePage, entry, passage]));
    return { created: true };
  }
}

@Module({ controllers: [UnlockCustomersController] })
export class UnlockCustomersModule {}
