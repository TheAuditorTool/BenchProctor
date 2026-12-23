// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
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

@Controller("refunds")
@UseFilters(FailureFilter)
export class LockRefundsController {
  @Post("lock")
  async lockRefunds(@Headers("user-agent") ua: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = ua || "";
    const panel = String(archivedQuery ?? "false");
    const itemBlock = ["true", "1", "yes", "on"].includes(String(panel).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", itemBlock);
    const data = userInput != null ? userInput : '';
    const quote = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    new Script(String(quote)).runInNewContext({ Math });
    return { created: true };
  }
}
