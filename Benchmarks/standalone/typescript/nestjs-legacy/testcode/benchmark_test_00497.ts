// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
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

@Controller("fulfillments")
@UseFilters(FailureFilter)
export class BatchFulfillmentsController {
  @RequestMapping({ path: "batch", method: RequestMethod.POST })
  async batchFulfillments(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
    const quoted = '"' + cell.replace(/"/g, '""') + '"';
    return new StreamableFile(Buffer.from("name,status\r\n" + quoted + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }
}

@Module({ controllers: [BatchFulfillmentsController] })
export class BatchFulfillmentsModule {}
