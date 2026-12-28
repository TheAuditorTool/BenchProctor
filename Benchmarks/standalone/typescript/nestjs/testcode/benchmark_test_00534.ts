// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("visits")
@UseFilters(FailureFilter)
export class NotifyVisitsController {
  @RequestMapping({ path: "notify/:id", method: RequestMethod.POST })
  async notifyVisits(@Param("id") pathId: string, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const memo: string = String(userInput);
    const quoteSheet: string[] = [];
    let block = 0;
    while (block < memo.length) { quoteSheet.push(memo.slice(block, block + 4096)); block += 4096; }
    const data: string = quoteSheet.join('');
    res.setHeader("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.cookie("__Host-session", sessionParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    }
    return { created: true };
  }
}

@Module({ controllers: [NotifyVisitsController] })
export class NotifyVisitsModule {}
