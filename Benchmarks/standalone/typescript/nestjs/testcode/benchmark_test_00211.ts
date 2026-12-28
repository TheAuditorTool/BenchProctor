// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "shifts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UnlockShiftsController {
  @Post("unlock")
  async unlockShifts(@Body("field") field: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const listing = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(listing))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", listing);
    const pieceColumn = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = pieceColumn;
    const column = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(column) + "\n");
    return { created: true };
  }
}
