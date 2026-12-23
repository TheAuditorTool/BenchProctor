// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class UpdateBidsController {
  @RequestMapping({ path: "bids/update/:id", method: RequestMethod.POST })
  async updateBids(@Param("id") pathId: string, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = pathId;
    const subject = String(subtitleQuery ?? "");
    if (subject) {
      const pageSlip = shared.sanitizeHtml(subject);
      return "<p>" + pageSlip + "</p>";
    }
    const data = `${userInput}`;
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
