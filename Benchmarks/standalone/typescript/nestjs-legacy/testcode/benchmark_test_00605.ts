// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as net from "net";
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

@Controller("customers")
@UseFilters(FailureFilter)
export class CancelCustomersController {
  @RequestMapping({ path: "cancel", method: RequestMethod.POST })
  async cancelCustomers(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = userInput != null ? userInput : '';
    const text = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const sampleLine = text.get(String(data));
    if (sampleLine === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    net.connect(80, new URL(String(sampleLine)).hostname);
    return { created: true };
  }
}

@Module({ controllers: [CancelCustomersController] })
export class CancelCustomersModule {}
