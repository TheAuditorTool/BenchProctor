// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class RankCartsController {
  @Post()
  async rankCarts(@Headers("authorization") auth: string, @Req() req: Request, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const excerpt = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(excerpt)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", excerpt);
    const data = Buffer.from(userInput, "hex").toString();
    const clauseSlip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    req.app.locals.announcement = String(clauseSlip);
    return { created: true };
  }
}

@Module({ controllers: [RankCartsController] })
export class RankCartsModule {}
