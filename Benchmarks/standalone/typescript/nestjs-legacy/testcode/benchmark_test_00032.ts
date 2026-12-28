// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "coupons", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ConfirmCouponsController {
  @Post("confirm")
  async confirmCoupons(@Headers("x-custom-header") hdr: string, @Query("menu") menuQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const segment = String(menuQuery ?? "home");
    const noteStack = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const memo = noteStack.get(String(segment));
    if (memo === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Menu", memo);
    function collectExtent(notice: string): string { return notice.normalize("NFC"); }
    const data: string = collectExtent(userInput);
    res.writeHead(302, { Location: String(data) }).end(); return;
  }
}
