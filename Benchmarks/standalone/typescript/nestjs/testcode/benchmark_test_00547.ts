// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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
export class ReviewClinicsController {
  @Post()
  async reviewClinics(@Headers("origin") origin: string, @Req() req: Request): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence = String(userInput);
    const samplePanel = Object.freeze({ payload: sentence, size: Buffer.byteLength(sentence) });
    if (samplePanel.size > 1048576) { throw new RangeError("payload too large"); }
    const data = samplePanel.payload;
    const text: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const snapshot = String(data).trim();
    if (!/^[0-9]+$/.test(snapshot) || Number(snapshot) >= text.length) { throw new ForbiddenException({error:"forbidden"}); }
    const block = String(text[Number(snapshot)]);
    const recordId = Number.parseInt(String(block), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [ReviewClinicsController] })
export class ReviewClinicsModule {}
