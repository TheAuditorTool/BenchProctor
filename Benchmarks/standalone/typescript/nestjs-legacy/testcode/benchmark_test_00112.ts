// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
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

@Controller("memberships")
@UseFilters(FailureFilter)
export class RateMembershipsController {
  @Post("rate")
  async rateMemberships(@Headers("origin") origin: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const compactParam = String(compactQuery ?? "false");
    const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", compactProcessed);
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const cellColumn = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    new Script(String(cellColumn)).runInNewContext({ Math });
    return { created: true };
  }
}
