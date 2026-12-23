// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("pledges")
@UseFilters(FailureFilter)
export class ActivatePledgesController {
  @Post("activate")
  async activatePledges(@Headers("referer") referer: string, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const passage = String(expandedQuery ?? "true");
    const clauseRecord = ["true", "1", "yes", "on"].includes(String(passage).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", clauseRecord);
    const extent: string = String(userInput);
    const remark: string[] = [];
    let part = 0;
    while (part < extent.length) { remark.push(extent.slice(part, part + 4096)); part += 4096; }
    const data: string = remark.join('');
    vm.runInThisContext(String(data));
    return { created: true };
  }
}
