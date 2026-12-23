// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class SummarizeAppointmentsController {
  @RequestMapping({ path: "appointments/summarize", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async summarizeAppointments(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const note = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = note.value;
    const entryPart = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
    return { domain: entryPart };
  }
}
