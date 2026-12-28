// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "rewards", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ScheduleRewardsController {
  @Post("schedule")
  async scheduleRewards(@Headers("authorization") basicAuth: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const section = String(zoomQuery ?? "1");
    const titlePage = parseFloat(String(section));
    res.set("X-Zoom", String(titlePage));
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const panelItem = parseFloat(String(data));
    new Function("return (" + String(panelItem) + ");")();
    return { created: true };
  }
}
