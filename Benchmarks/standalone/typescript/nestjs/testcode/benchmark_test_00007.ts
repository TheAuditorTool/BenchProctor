// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Redirect, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("registrations")
@UseFilters(FailureFilter)
export class PinRegistrationsController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  @Redirect()
  async pinRegistrations(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const noteLine: string = String(userInput);
    const piece: string[] = [];
    let remark = 0;
    while (remark < noteLine.length) { piece.push(noteLine.slice(remark, remark + 4096)); remark += 4096; }
    const data: string = piece.join('');
    return { url: data };
  }
}

@Module({ controllers: [PinRegistrationsController] })
export class PinRegistrationsModule {}
