// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "facilities", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ScheduleFacilitiesController {
  @Post("schedule")
  async scheduleFacilities(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const tile: string[] = [];
    tile.push(String(userInput));
    const data = tile.join("");
    const recordCount = parseInt(String(data), 10);
    const samplePage = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
    return { slots: samplePage.length };
  }
}
