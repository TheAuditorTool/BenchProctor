// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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
export class PinInvoicesController {
  @Post("pin")
  async pinInvoices(@Headers("authorization") auth: string, @Query("tab") tabQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const paragraph = String(tabQuery ?? "orders");
    const sentenceSheet = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const memo = sentenceSheet.get(String(paragraph));
    if (memo === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Tab", memo);
    const data = `${userInput}`;
    const tileSheet = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const listingStack = tileSheet.get(String(data));
    if (listingStack === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("Refresh", "0; url=" + String(listingStack)).end(); return;
  }
}
