// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, UnauthorizedException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import * as zod from "zod";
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

@Controller("balances")
@UseFilters(FailureFilter)
export class ScheduleBalancesController {
  @Post("schedule")
  async scheduleBalances(@Headers("x-custom-header") hdr: string, @Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      const receiptTokenKid = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + receiptTokenKid + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    const data = Buffer.from(userInput, "hex").toString();
    const [headerPart, payloadPart, signaturePart] = String(data).split(".");
    const signingKey = process.env.JWT_SIGNING_KEY;
    if (!signingKey) { throw new InternalServerErrorException({ error: "token signing is not configured" }); }
    const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
    const given = Buffer.from(signaturePart || "", "base64url");
    if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
    if (claims.iss !== "https://issuer.internal" || claims.aud !== "orders-api") { throw new UnauthorizedException({ error: "invalid token" }); }
    return { sub: claims.sub };
  }
}
