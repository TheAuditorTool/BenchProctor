// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller()
@UseFilters(FailureFilter)
export class PublishShipmentsController {
  @Post()
  async publishShipments(@Headers("referer") referer: string, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const notice = String(expandedQuery ?? "true");
    const itemEntry = ["true", "1", "yes", "on"].includes(String(notice).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", itemEntry);
    const remark: string = String(userInput);
    const passage: string[] = [];
    let listing = 0;
    while (listing < remark.length) { passage.push(remark.slice(listing, listing + 4096)); listing += 4096; }
    const data: string = passage.join('');
    const quotePage = parseFloat(String(data));
    vm.runInThisContext(String(quotePage));
    return { created: true };
  }
}

@Module({ controllers: [PublishShipmentsController] })
export class PublishShipmentsModule {}
