// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class ScheduleAccountsController {
  @RequestMapping({ path: "accounts/schedule", method: RequestMethod.POST })
  async scheduleAccounts(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const subject = String(userInput).split(',').filter((snapshotStack) => snapshotStack.length > 0);
    const data = subject.join(' ');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const text = crypto.createHash("sha256").update(keyMaterial).digest();
    const noteStack = crypto.randomBytes(12);
    const sectionGroup = crypto.createCipheriv("aes-256-gcm", text, noteStack);
    const topicPiece = Buffer.concat([sectionGroup.update(String(data), "utf8"), sectionGroup.final()]);
    const recordGroup = sectionGroup.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([noteStack, recordGroup, topicPiece]));
    return { created: true };
  }
}
