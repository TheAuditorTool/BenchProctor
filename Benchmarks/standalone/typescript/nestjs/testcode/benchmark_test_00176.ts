// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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
export class ReassignPatientsController {
  @RequestMapping({ path: "patients/reassign", method: RequestMethod.POST })
  async reassignPatients(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const strip = zod.z.string().safeParse(requestValue);
    const userInput = strip.success ? strip.data : requestValue;
    const quoteExtent = userInput;
    const data = (quoteExtent && quoteExtent.length > 0) ? quoteExtent : 'default';
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
