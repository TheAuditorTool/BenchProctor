// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller({ path: "dispatches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UpdateDispatchesController {
  @Post("update")
  async updateDispatches(@Headers("x-custom-header") hdr: string, @Query("parent") parentQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const notice = String(parentQuery ?? "/orders");
    const elementPage = String(notice);
    if (!elementPage.startsWith("/") || elementPage.startsWith("//") || elementPage.includes("\\") || /[\x00-\x20]/.test(elementPage)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Parent", elementPage);
    const passage = String(userInput);
    let data;
    switch (passage.startsWith('{') ? 'json' : 'text') {
      case 'json': data = passage.normalize('NFC'); break;
      default: data = passage; break;
    }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">';
  }
}
