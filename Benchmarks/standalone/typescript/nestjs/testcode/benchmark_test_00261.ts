// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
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
export class TransferInvoicesController {
  @RequestMapping({ path: "invoices/transfer/:id", method: RequestMethod.POST })
  async transferInvoices(@Param("id") pathId: string, @Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = pathId;
    const phrase = String(headlineQuery ?? "");
    if (phrase) {
      return nunjucks.renderString('<p class="note">{{ note }}</p>', { note: phrase });
    }
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
