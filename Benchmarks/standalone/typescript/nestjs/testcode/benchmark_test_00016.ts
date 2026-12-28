// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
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
export class CreateCartsController {
  @RequestMapping({ path: "carts/create", method: RequestMethod.POST })
  async createCarts(@Headers("referer") referer: string, @Query("channel") channelQuery: string): Promise<unknown> {
    const requestValue = referer || "";
    const memo = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(memo);
    const userInput = memo.value;
    const channelParam = String(channelQuery ?? "web");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)));
    function composeSheet(stripLeaf: string): string { return stripLeaf.normalize("NFC"); }
    const data: string = composeSheet(userInput);
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
    return { created: true };
  }
}
