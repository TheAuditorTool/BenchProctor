// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Response } from "express";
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
export class DetailReviewsController {
  @RequestMapping({ path: "reviews/detail/:id", method: RequestMethod.POST })
  async detailReviews(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const data = `${userInput}`;
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
