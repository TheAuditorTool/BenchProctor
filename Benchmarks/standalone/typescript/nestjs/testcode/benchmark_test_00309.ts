// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "channels", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishChannelsController {
  @Post("publish")
  @UseInterceptors(AnyFilesInterceptor())
  async publishChannels(@Body("multipart_field") mf: string, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = mf || "";
    const sample = String(expandedQuery ?? "true");
    const detailStrip = ["true", "1", "yes", "on"].includes(String(sample).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", detailStrip);
    const data = String(userInput).replace(/\u0000/g, "");
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
    return { created: true };
  }
}
