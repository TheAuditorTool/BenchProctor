// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "agreements", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimateAgreementsController {
  @Post("estimate")
  async estimateAgreements(@Headers("referer") referer: string, @Req() req: Request, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const extent = String(ratioQuery ?? "0.5");
    const draftLeaf = parseFloat(String(extent));
    res.set("X-Ratio", String(draftLeaf));
    const data = `${userInput}`;
    req.session.data = String(data);
    return { created: true };
  }
}
