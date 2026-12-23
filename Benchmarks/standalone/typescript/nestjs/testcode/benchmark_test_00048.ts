// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("periods")
@UseFilters(FailureFilter)
export class UpdatePeriodsController {
  @Post("update")
  async updatePeriods(@Headers("origin") origin: string, @Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      const element = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + element + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const tokenParts = String(data).split(".");
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
