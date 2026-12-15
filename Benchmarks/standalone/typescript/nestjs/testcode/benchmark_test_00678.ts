// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller("invoices")
@UseFilters(FailureFilter)
export class RescheduleInvoicesController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async rescheduleInvoices(@Headers("x-forwarded-for") xff: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const userInput = xff || "";
    const caption = String(captionQuery ?? "");
    if (caption) { return shared.renderMarkdown(caption); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    const processed = shared.renderMarkdown(data);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
    return page;
  }
}

@Module({ controllers: [RescheduleInvoicesController] })
export class RescheduleInvoicesModule {}
