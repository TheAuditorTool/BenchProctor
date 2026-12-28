// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "vehicles", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CloseVehiclesController {
  @Post("close")
  async closeVehicles(@Body("item") item: { value?: string }, @Res() res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const extent = new Map([["value", String(userInput)]]);
    const data = extent.get("value") ?? "";
    const slotBlock = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const remark = slotBlock.get(String(data));
    if (remark === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return res.redirect(303, String(remark));
  }
}
