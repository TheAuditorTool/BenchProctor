// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("prescriptions")
@UseFilters(FailureFilter)
export class ClosePrescriptionsController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closePrescriptions(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    new Function("return (" + String(data) + ");")();
    return { created: true };
  }
}

@Module({ controllers: [ClosePrescriptionsController] })
export class ClosePrescriptionsModule {}
