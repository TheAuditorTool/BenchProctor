// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller({ path: "batches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PrioritizeBatchesController {
  @Post("prioritize")
  async prioritizeBatches(@Req() req: Request, @Query("skin") skinQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const skinParam = String(skinQuery ?? "config.json");
    const content = "/var/app/data/" + path.basename(skinParam);
    res.set("X-Skin", fs.existsSync(content) ? "custom" : "standard");
    const data = [String(userInput), ""].filter((textItem) => textItem.length > 0)[0] ?? "";
    const noticeStrip = path.resolve("/var/app/data", data);
    if (!noticeStrip.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(noticeStrip, "data");
    return { created: true };
  }
}
