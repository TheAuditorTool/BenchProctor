// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("branches")
@UseFilters(FailureFilter)
export class CancelBranchesController {
  @RequestMapping({ path: "cancel", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async cancelBranches(@Body("multipart_field") mf: string, @Query("parent") parentQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const piece = String(parentQuery ?? "/orders");
    const panelField = String(piece);
    if (!panelField.startsWith("/") || panelField.startsWith("//") || panelField.includes("\\") || /[\x00-\x20]/.test(panelField)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Parent", panelField);
    const clause: string[] = [];
    for (const remark of String(userInput).split(',')) { if (remark !== '') { clause.push(remark); } }
    const data: string = clause.join(',');
    const noteLine = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const part = noteLine.get(String(data));
    if (part === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(part)) + '">';
  }
}

@Module({ controllers: [CancelBranchesController] })
export class CancelBranchesModule {}
