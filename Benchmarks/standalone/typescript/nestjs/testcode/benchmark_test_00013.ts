// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("estimates")
@UseFilters(FailureFilter)
export class PrioritizeEstimatesController {
  @RequestMapping({ path: "prioritize", method: RequestMethod.POST })
  async prioritizeEstimates(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const text: string = String(userInput);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const data: string = collected.join('');
    const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    await fetch(String(processed), { redirect: "manual" });
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeEstimatesController] })
export class PrioritizeEstimatesModule {}
