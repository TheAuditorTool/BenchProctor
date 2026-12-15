// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("batches")
@UseFilters(FailureFilter)
export class SubmitBatchesController {
  @Post("submit")
  async submitBatches(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
    return { created: true };
  }
}
