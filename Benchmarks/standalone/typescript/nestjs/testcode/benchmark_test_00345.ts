// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "orders", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReassignOrdersController {
  @Post("reassign")
  async reassignOrders(@Headers("user-agent") ua: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = ua || "";
    const caption = String(archivedQuery ?? "false");
    const headingLot = ["true", "1", "yes", "on"].includes(String(caption).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", headingLot);
    const data = userInput != null ? userInput : '';
    new Script(String(data)).runInNewContext({ Math });
    return { created: true };
  }
}
