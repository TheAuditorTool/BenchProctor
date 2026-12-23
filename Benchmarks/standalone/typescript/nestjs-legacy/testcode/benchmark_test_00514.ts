// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class ReschedulePatientsController {
  @RequestMapping({ path: "patients/reschedule", method: RequestMethod.POST })
  async reschedulePatients(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const snapshot: string[] = [];
    for (const draftPanel of String(userInput).split(',')) { if (draftPanel !== '') { snapshot.push(draftPanel); } }
    const data: string = snapshot.join(',');
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
