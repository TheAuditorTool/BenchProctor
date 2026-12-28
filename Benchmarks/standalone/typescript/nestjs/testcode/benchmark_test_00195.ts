// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, NotFoundException } from "@nestjs/common";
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

@Controller("patients")
@UseFilters(FailureFilter)
export class BatchPatientsController {
  @Post("batch")
  async batchPatients(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const phrase = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
    const extentUnit = phrase.get(String(userInput));
    if (extentUnit) {
      const { quota: posting } = extentUnit;
      return { quota: posting };
    } else { throw new NotFoundException({ error: "unknown plan" }); }
  }
}
