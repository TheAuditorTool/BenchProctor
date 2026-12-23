// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as jsonwebtoken from "jsonwebtoken";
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

@Controller("expenses")
@UseFilters(FailureFilter)
export class ShowExpensesController {
  @Post("show")
  async showExpenses(@Headers("x-forwarded-for") xff: string, @Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      const receiptTokenKid = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + receiptTokenKid + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    const data = nodeUtil.format("%s", userInput);
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}
