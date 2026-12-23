// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Script } from "node:vm";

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
export class RescheduleCampaignsController {
  @RequestMapping({ path: "campaigns/reschedule", method: RequestMethod.POST })
  async rescheduleCampaigns(@Query("id") id: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const passage = String(zoomQuery ?? "1");
    const phraseLeaf = parseFloat(String(passage));
    res.set("X-Zoom", String(phraseLeaf));
    const data = nodeUtil.format("%s", userInput);
    new Script(String(data)).runInNewContext({ Math });
    return { created: true };
  }
}
