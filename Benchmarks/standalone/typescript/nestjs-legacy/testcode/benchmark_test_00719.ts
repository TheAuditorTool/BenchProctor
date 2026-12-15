// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("appointments")
@UseFilters(FailureFilter)
export class MergeAppointmentsController {
  @RequestMapping({ path: "merge", method: RequestMethod.POST })
  async mergeAppointments(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    vm.runInNewContext(String(parsedNum), { Math });
    return { created: true };
  }
}

@Module({ controllers: [MergeAppointmentsController] })
export class MergeAppointmentsModule {}
