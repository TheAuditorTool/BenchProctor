// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "leads", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ListLeadsController {
  @Post("list")
  async listLeads(@Body("item") item: { value?: string }, @Query("token") tokenQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const fragment = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(fragment);
    const userInput = fragment.value;
    const draftPage: string[] = [];
    for (const portionStack of String(userInput).split(',')) { if (portionStack !== '') { draftPage.push(portionStack); } }
    const data: string = draftPage.join(',');
    res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    const tokenParam = String(tokenQuery ?? "");
    if (tokenParam) {
      res.cookie("__Host-token", tokenParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
    }
    return { created: true };
  }
}
