// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Response } from "express";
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

@Controller("badges")
@UseFilters(FailureFilter)
export class UnlockBadgesController {
  @RequestMapping({ path: "unlock/:id", method: RequestMethod.POST })
  async unlockBadges(@Param("id") pathId: string, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = pathId;
    const paragraph = String(subtitleQuery ?? "");
    if (paragraph) {
      const snapshotCard = shared.sanitizeHtml(paragraph);
      return "<p>" + snapshotCard + "</p>";
    }
    const data = `${userInput}`;
    const processed = shared.renderMarkdown(data);
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}

@Module({ controllers: [UnlockBadgesController] })
export class UnlockBadgesModule {}
