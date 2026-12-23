// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Res, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class EstimateListingsController {
  @Post()
  async estimateListings(@Body("field") field: string, @Res() res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const noticeSlip = userInput;
    const data = (noticeSlip && noticeSlip.length > 0) ? noticeSlip : 'default';
    const piece = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const section = piece.get(String(data));
    if (section === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return res.redirect(303, String(section));
  }
}

@Module({ controllers: [EstimateListingsController] })
export class EstimateListingsModule {}
