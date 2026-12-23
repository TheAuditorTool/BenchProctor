// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ReschedulePeriodsController {
  @Post()
  async reschedulePeriods(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const panel: string = String(userInput);
    const chunkUnit: string[] = [];
    let piece = 0;
    while (piece < panel.length) { chunkUnit.push(panel.slice(piece, piece + 4096)); piece += 4096; }
    const data: string = chunkUnit.join('');
    const slot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    http.get(slot);
    return { created: true };
  }
}

@Module({ controllers: [ReschedulePeriodsController] })
export class ReschedulePeriodsModule {}
