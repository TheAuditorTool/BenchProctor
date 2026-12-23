// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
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
export class PinTermsController {
  @Post()
  async pinTerms(@Headers("referer") referer: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const slot = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(slot))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", slot);
    const pageSlip = String(userInput);
    let data;
    switch (pageSlip.startsWith('{') ? 'json' : 'text') {
      case 'json': data = pageSlip.normalize('NFC'); break;
      default: data = pageSlip; break;
    }
    new Function("return (" + String(data) + ");")();
    return { created: true };
  }
}

@Module({ controllers: [PinTermsController] })
export class PinTermsModule {}
