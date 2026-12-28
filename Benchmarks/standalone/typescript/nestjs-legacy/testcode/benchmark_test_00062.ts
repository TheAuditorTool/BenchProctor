// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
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

@Controller()
@UseFilters(FailureFilter)
export class SuspendAllocationsController {
  @RequestMapping({ path: "allocations/suspend", method: RequestMethod.POST })
  async suspendAllocations(@Headers("origin") origin: string, @Query("chapter") chapterQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const content = String(chapterQuery ?? "intro");
    const summarySheet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(content));
    res.set("X-Chapter", summarySheet);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const note = dgram.createSocket("udp4");
    note.send("ping", 514, new URL(String(data)).hostname, () => note.close());
    return { created: true };
  }
}
