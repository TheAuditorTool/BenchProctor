// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class BatchTicketsController {
  @RequestMapping({ path: "tickets/batch", method: RequestMethod.POST })
  async batchTickets(@Body("variables") vars: { input?: string }, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.append("Set-Cookie", "session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    res.cookie("__Secure-token", data, { secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }
}
