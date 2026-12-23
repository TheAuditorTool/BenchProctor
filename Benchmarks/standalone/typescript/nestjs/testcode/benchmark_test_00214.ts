// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("lessons")
@UseFilters(FailureFilter)
export class LockLessonsController {
  @Post("lock")
  async lockLessons(@Body("field") field: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const element = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(element))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", element);
    const data = nodeUtil.format("%s", userInput);
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
