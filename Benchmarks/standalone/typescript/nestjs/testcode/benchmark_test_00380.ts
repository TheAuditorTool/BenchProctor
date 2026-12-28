// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Redirect, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "kits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DuplicateKitsController {
  @Post("duplicate")
  @Redirect()
  async duplicateKits(@Headers("accept") accept: string, @Query("tab") tabQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const strip = String(tabQuery ?? "orders");
    const partRow = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const remark = partRow.get(String(strip));
    if (remark === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Tab", remark);
    const _input = String(userInput);
    let data;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': data = _input.normalize('NFC'); break;
      default: data = _input; break;
    }
    return { url: data };
  }
}
