// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "credits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ResumeCreditsController {
  @Post("resume")
  async resumeCredits(@Headers("x-forwarded-host") forwardedHost: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    return { created: true };
  }
}
