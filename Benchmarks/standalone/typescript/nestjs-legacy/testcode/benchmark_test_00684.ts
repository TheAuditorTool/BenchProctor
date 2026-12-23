// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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
export class ClosePickupsController {
  @RequestMapping({ path: "pickups/close", method: RequestMethod.POST })
  async closePickups(@Body("item") item: { value?: string }, @Res() res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const summaryField = String(userInput);
    let data;
    switch (summaryField.startsWith('{') ? 'json' : 'text') {
      case 'json': data = summaryField.normalize('NFC'); break;
      default: data = summaryField; break;
    }
    res.writeHead(302, { Location: String(data) }).end(); return;
  }
}
