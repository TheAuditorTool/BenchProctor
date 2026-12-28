// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SplitBatchesController {
  @Post()
  async splitBatches(@Headers("referer") referer: string, @Req() req: Request, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const extent = String(ratioQuery ?? "0.5");
    const detailUnit = parseFloat(String(extent));
    res.set("X-Ratio", String(detailUnit));
    const data = `${userInput}`;
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.session.data = String(data);
    return { created: true };
  }
}

@Module({ controllers: [SplitBatchesController] })
export class SplitBatchesModule {}
