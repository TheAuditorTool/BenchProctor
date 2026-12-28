// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("allocations")
@UseFilters(FailureFilter)
export class EstimateAllocationsController {
  @Post("estimate")
  async estimateAllocations(@Headers("authorization") auth: string, @Req() req: Request, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const text = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(text))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", text);
    const data = String(userInput).replace(/\u0000/g, "");
    req.session.data = String(data);
    return { created: true };
  }
}
