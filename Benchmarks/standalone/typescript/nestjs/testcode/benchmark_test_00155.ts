// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Post, Query, Req, BadRequestException } from "@nestjs/common";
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

@Controller("kits")
@UseFilters(FailureFilter)
export class TrackKitsController {
  @Post("track")
  @Header("Content-Type", "text/html")
  async trackKits(@Req() req: Request, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const subtitleParam = String(subtitleQuery ?? "");
    if (subtitleParam) {
      const subtitleProcessed = shared.renderMarkdown(subtitleParam);
      return "<p>" + subtitleProcessed + "</p>";
    }
    const data = Buffer.from(userInput, "base64").toString();
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + data + "</div>";
  }
}
