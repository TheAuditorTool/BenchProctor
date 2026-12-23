// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller("agreements")
@UseFilters(FailureFilter)
export class SplitAgreementsController {
  @Post("split")
  async splitAgreements(@Headers("x-custom-header") hdr: string, @Query("menu") menuQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const field = String(menuQuery ?? "home");
    const passageBatch = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const topic = passageBatch.get(String(field));
    if (topic === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Menu", topic);
    const data = `${userInput}`;
    const fragment = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const detail = fragment.get(String(data));
    if (detail === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(detail)) + '">';
  }
}
