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
export class TransferCreditsController {
  @Post()
  async transferCredits(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const cell: string[] = [];
    for (const detailBlock of String(userInput).split(',')) { if (detailBlock !== '') { cell.push(detailBlock); } }
    const data: string = cell.join(',');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const posting = crypto.createHash("sha256").update(keyMaterial).digest();
    const contentRecord = crypto.randomBytes(12);
    const sampleBlock = crypto.createCipheriv("aes-256-gcm", posting, contentRecord);
    const paragraphPanel = Buffer.concat([sampleBlock.update(String(data), "utf8"), sampleBlock.final()]);
    const segmentField = sampleBlock.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([contentRecord, segmentField, paragraphPanel]));
    return { created: true };
  }
}

@Module({ controllers: [TransferCreditsController] })
export class TransferCreditsModule {}
