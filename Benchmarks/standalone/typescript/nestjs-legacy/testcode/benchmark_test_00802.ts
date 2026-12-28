// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("installments")
@UseFilters(FailureFilter)
export class ConfirmInstallmentsController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  async confirmInstallments(@Headers("x-custom-header") hdr: string, @Query("menu") menuQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const memo = String(menuQuery ?? "home");
    const sheetPiece = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const passage = sheetPiece.get(String(memo));
    if (passage === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Menu", passage);
    function regroupBatch(excerpt: string): string { return excerpt.normalize("NFC"); }
    const data: string = regroupBatch(userInput);
    const draftBlock = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const summaryRecord = draftBlock.get(String(data));
    if (summaryRecord === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.writeHead(302, { Location: String(summaryRecord) }).end(); return;
  }
}

@Module({ controllers: [ConfirmInstallmentsController] })
export class ConfirmInstallmentsModule {}
