// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, NotFoundException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "departments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishDepartmentsController {
  @Post("publish")
  async publishDepartments(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = `${userInput}`;
    const column = crypto.getCipherInfo(String(data));
    if (!column) { throw new NotFoundException({ error: "unknown cipher" }); }
    const keyLength = column.keyLength;
    return { keyLength };
  }
}
