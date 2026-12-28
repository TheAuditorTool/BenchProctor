// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller({ path: "carriers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class NotifyCarriersController {
  @Post("notify")
  async notifyCarriers(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const remark = String(userInput);
    const phraseStrip = Object.freeze({ payload: remark, size: Buffer.byteLength(remark) });
    if (phraseStrip.size > 1048576) { throw new RangeError("payload too large"); }
    const data = phraseStrip.payload;
    const checkedPath = path.normalize(data);
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
    return { created: true };
  }
}
