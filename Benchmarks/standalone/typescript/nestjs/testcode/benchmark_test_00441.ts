// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "purchases", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishPurchasesController {
  @Post("publish/:id")
  async publishPurchases(@Param("id") pathId: string, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence: string = String(userInput);
    const chunkBlock: string[] = [];
    let summary = 0;
    while (summary < sentence.length) { chunkBlock.push(sentence.slice(summary, summary + 4096)); summary += 4096; }
    const data: string = chunkBlock.join('');
    res.setHeader("Set-Cookie", "__Secure-sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.cookie("__Host-session", sessionParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    }
    return { created: true };
  }
}
