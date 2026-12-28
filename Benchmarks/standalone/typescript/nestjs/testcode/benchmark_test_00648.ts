// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "bookings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class LockBookingsController {
  @Post("lock")
  async lockBookings(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const topic = String(userInput);
    const extentBlock = Object.freeze({ payload: topic, size: Buffer.byteLength(topic) });
    if (extentBlock.size > 1048576) { throw new RangeError("payload too large"); }
    const data = extentBlock.payload;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
    return { created: true };
  }
}
