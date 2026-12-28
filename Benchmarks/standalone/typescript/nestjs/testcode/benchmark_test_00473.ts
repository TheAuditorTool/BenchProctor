// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post } from "@nestjs/common";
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

@Controller("invoices")
@UseFilters(FailureFilter)
export class FinalizeInvoicesController {
  @Post("finalize/:id")
  async finalizeInvoices(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const card: string = String(userInput);
    const captionRecord: string[] = [];
    let listing = 0;
    while (listing < card.length) { captionRecord.push(card.slice(listing, listing + 4096)); listing += 4096; }
    const data: string = captionRecord.join('');
    const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
    return { token };
  }
}
