// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ApproveInvoicesController {
  @RequestMapping({ path: "approve", method: RequestMethod.POST })
  async approveInvoices(@Body("field") field: string, @Query("feed") feedQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const memo = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let quoteGroup = "";
    try { const row = new URL(String(memo)); quoteGroup = row.protocol + "//" + row.hostname + ":" + (row.port || (row.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(quoteGroup)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", memo);
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    return res.redirect(303, String(data));
  }
}

@Module({ controllers: [ApproveInvoicesController] })
export class ApproveInvoicesModule {}
