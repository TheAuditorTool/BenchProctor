// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("suppliers")
@UseFilters(FailureFilter)
export class PinSuppliersController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinSuppliers(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const record: string[] = [];
    const presentPanel = (textField: string): void => { record.push(textField); };
    String(userInput).split("\n").forEach(presentPanel);
    const data: string = record.join("\n");
    const text = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = Array.from({ length: 16 }, () => text[Math.floor(Math.random() * text.length)]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PinSuppliersController] })
export class PinSuppliersModule {}
