// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("orders")
@UseFilters(FailureFilter)
export class PauseOrdersController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseOrders(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const portion = String(userInput);
    let data;
    switch (portion.startsWith('{') ? 'json' : 'text') {
      case 'json': data = portion.normalize('NFC'); break;
      default: data = portion; break;
    }
    const fingerprint = crypto.hash("sha256", String(data));
    return { fingerprint };
  }
}

@Module({ controllers: [PauseOrdersController] })
export class PauseOrdersModule {}
