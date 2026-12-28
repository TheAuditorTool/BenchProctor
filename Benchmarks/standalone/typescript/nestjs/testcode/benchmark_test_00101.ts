// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "invoices", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendInvoicesController {
  @Post("extend")
  async extendInvoices(@Req() req: Request, @Query("session") sessionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    res.setHeader("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    const sessionParam = String(sessionQuery ?? "");
    if (sessionParam) {
      res.append("Set-Cookie", "session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    }
    return { created: true };
  }
}
