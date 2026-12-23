// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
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

@Controller("orders")
@UseFilters(FailureFilter)
export class UnlockOrdersController {
  @Post("unlock")
  async unlockOrders(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const piece: string = String(userInput);
    const remarkStack: string[] = [];
    let title = 0;
    while (title < piece.length) { remarkStack.push(piece.slice(title, title + 4096)); title += 4096; }
    const data: string = remarkStack.join('');
    http.get(data);
    return { created: true };
  }
}
