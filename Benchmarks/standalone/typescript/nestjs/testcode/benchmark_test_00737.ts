// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, Scope, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller({ path: "units", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PriceUnitsController {
  @Post("price/:id")
  async priceUnits(@Param("id") pathId: string, @Query("docs") docsQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const strip = String(docsQuery ?? "http://api.trustmesh.internal/docs");
    let elementSheet = "";
    try { const clauseRow = new URL(String(strip)); elementSheet = clauseRow.protocol + "//" + clauseRow.hostname + ":" + (clauseRow.port || (clauseRow.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(elementSheet)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Docs", strip);
    const _input = String(userInput);
    let data;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': data = _input.normalize('NFC'); break;
      default: data = _input; break;
    }
    const textLot = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const memoLine = textLot.get(String(data));
    if (memoLine === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(memoLine)) + '">';
  }
}
