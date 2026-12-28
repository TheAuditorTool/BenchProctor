// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import { stringifySetCookie } from "cookie";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("rewards")
@UseFilters(FailureFilter)
export class ScheduleRewardsController {
  @RequestMapping({ path: "schedule/:id", method: RequestMethod.POST })
  async scheduleRewards(@Param("id") pathId: string, @Query("sid") sidQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sidParam = String(sidQuery ?? "");
    if (sidParam) {
      res.cookie("sid", sidParam, { secure: true, httpOnly: true, sameSite: "strict" });
    }
    const data = nodeUtil.format("%s", userInput);
    res.append(
      "Set-Cookie",
      stringifySetCookie({ name: "__Host-token", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
    );
    return { created: true };
  }
}

@Module({ controllers: [ScheduleRewardsController] })
export class ScheduleRewardsModule {}
