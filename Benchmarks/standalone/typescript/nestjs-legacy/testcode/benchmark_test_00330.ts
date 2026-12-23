// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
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

@Controller("jobs")
@UseFilters(FailureFilter)
export class TrackJobsController {
  @Post("track")
  async trackJobs(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const note = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
    const userInput = note.value;
    const captionBatch = new Map([["value", String(userInput)]]);
    const data = captionBatch.get("value") ?? "";
    const keyLength = crypto.getCipherInfo(String(data))?.keyLength ?? 0;
    return { keyLength };
  }
}
