// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Post, Query, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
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

@Controller({ path: "grants", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DetailGrantsController {
  @Post("detail")
  @Header("Content-Type", "text/html")
  async detailGrants(@Req() req: Request, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const subtitleParam = String(subtitleQuery ?? "");
    if (subtitleParam) {
      const subtitleProcessed = shared.renderMarkdown(subtitleParam);
      return "<p>" + subtitleProcessed + "</p>";
    }
    const data = Buffer.from(userInput, "base64").toString();
    return "<div>" + data + "</div>";
  }
}
