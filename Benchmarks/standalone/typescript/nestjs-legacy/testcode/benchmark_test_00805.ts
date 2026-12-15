// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";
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
export class ReopenInvoicesController {
  @RequestMapping({ path: "reopen", method: RequestMethod.POST })
  async reopenInvoices(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = nodeUtil.format("%s", userInput);
    const emailMatch = String(data).match(/@([A-Za-z0-9.-]+)$/);
    if (emailMatch) {
      const domain = emailMatch[1];
      return { domain };
    } else { throw new BadRequestException({ error: "not an email address" }); }
    return { created: true };
  }
}

@Module({ controllers: [ReopenInvoicesController] })
export class ReopenInvoicesModule {}
