// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class EstimateBalancesController {
  @RequestMapping({ path: "balances/estimate", method: RequestMethod.POST })
  async estimateBalances(@Headers("x-forwarded-host") forwardedHost: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = forwardedHost || "";
    const listing = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(listing))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", listing);
    const detailBatch = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = detailBatch;
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    fs.appendFileSync("report.csv", data + ",ok\n");
    return { status: "ok" };
  }
}
