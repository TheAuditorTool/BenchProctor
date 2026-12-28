// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class RankUnitsController {
  @RequestMapping({ path: "units/rank", method: RequestMethod.POST })
  async rankUnits(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const sampleCard = fs.openSync("/dev/urandom", "r");
    const columnLine = Buffer.alloc(12);
    fs.readSync(sampleCard, columnLine, 0, 12, null);
    fs.closeSync(sampleCard);
    const token = columnLine.toString("base64url") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
