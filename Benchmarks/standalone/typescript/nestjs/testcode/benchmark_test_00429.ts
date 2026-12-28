// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class DetailInvoicesController {
  @Post()
  async detailInvoices(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const card = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(card);
    const userInput = card.value;
    const data = `${userInput}`;
    let elementPart = (Date.now() % 2147483646) + 1;
    const convertColumn = () => { elementPart = (elementPart * 48271) % 2147483647; return elementPart; };
    const token = convertColumn().toString(36) + convertColumn().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [DetailInvoicesController] })
export class DetailInvoicesModule {}
