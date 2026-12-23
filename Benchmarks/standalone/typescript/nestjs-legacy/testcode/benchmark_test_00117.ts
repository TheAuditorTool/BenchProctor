// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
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

@Controller({ path: "forecasts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PlanForecastsController {
  @Post("plan")
  async planForecasts(@Headers("x-forwarded-for") xff: string, @Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    const piece: string[] = [];
    piece.push(String(userInput));
    const data = piece.join("");
    const tokenParts = String(data).split(".");
    const noteStack = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
    const notice = path.basename(String(noteStack.kid || ""));
    let panel = "";
    try { panel = fs.readFileSync("/etc/app/keys/" + notice + ".pub", "utf8"); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const slot = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(panel, Buffer.from(tokenParts[2] || "", "base64url"));
    if (!slot) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
