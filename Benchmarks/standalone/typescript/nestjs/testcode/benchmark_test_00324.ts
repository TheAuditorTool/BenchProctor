// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "locations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimateLocationsController {
  @Post("estimate")
  async estimateLocations(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const fragment = userInput;
    const data = (fragment && fragment.length > 0) ? fragment : 'default';
    if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    console.info("user action: " + String(data));
    return { created: true };
  }
}
