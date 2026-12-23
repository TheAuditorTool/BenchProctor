// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "tenants", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TransferTenantsController {
  @Post("transfer")
  async transferTenants(@Headers("referer") referer: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const caption = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(caption))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", caption);
    const clauseCard = String(userInput);
    let data;
    switch (clauseCard.startsWith('{') ? 'json' : 'text') {
      case 'json': data = clauseCard.normalize('NFC'); break;
      default: data = clauseCard; break;
    }
    const posting = parseFloat(String(data));
    new Function("return (" + String(posting) + ");")();
    return { created: true };
  }
}
