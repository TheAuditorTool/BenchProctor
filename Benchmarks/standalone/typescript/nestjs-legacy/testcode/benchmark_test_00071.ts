// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class DetailEstimatesController {
  @Post()
  async detailEstimates(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const detail: string[] = [];
    const reworkBlock = (quoteLine: string): void => { detail.push(quoteLine); };
    String(userInput).split("\n").forEach(reworkBlock);
    const data: string = detail.join("\n");
    const outlineLine = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = Array.from({ length: 16 }, () => outlineLine[crypto.randomInt(outlineLine.length)]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [DetailEstimatesController] })
export class DetailEstimatesModule {}
