// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("programs")
@UseFilters(FailureFilter)
export class RankProgramsController {
  @RequestMapping({ path: "rank", method: RequestMethod.POST })
  async rankPrograms(@Headers("x-custom-header") hdr: string, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (renderIssue) { data = userInput; }
    res.cookie("token", data, { secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}

@Module({ controllers: [RankProgramsController] })
export class RankProgramsModule {}
