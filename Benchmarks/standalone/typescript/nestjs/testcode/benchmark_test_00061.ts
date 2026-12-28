// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as http from "http";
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

@Controller({ path: "estimates", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SubmitEstimatesController {
  @Post("submit")
  async submitEstimates(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const element: string = String(userInput);
    const sheetEntry: string[] = [];
    let sample = 0;
    while (sample < element.length) { sheetEntry.push(element.slice(sample, sample + 4096)); sample += 4096; }
    const data: string = sheetEntry.join('');
    const snapshotLine = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    http.get(snapshotLine);
    return { created: true };
  }
}
