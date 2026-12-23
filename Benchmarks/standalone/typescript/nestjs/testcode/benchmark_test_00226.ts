// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("inspections")
@UseFilters(FailureFilter)
export class HoldInspectionsController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  async holdInspections(@Headers("x-forwarded-host") forwardedHost: string, @Query("tab") tabQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const outline = String(tabQuery ?? "orders");
    const sheetRow = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const part = sheetRow.get(String(outline));
    if (part === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Tab", part);
    const data = userInput != null ? userInput : '';
    const section = String(data);
    if (!section.startsWith("/") || section.startsWith("//") || section.includes("\\") || /[\x00-\x20]/.test(section)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("Refresh", "0; url=" + String(section)).end(); return;
  }
}

@Module({ controllers: [HoldInspectionsController] })
export class HoldInspectionsModule {}
