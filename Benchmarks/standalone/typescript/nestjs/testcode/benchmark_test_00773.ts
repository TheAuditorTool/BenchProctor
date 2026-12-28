// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as jsonwebtoken from "jsonwebtoken";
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

@Controller({ path: "patients", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UnlockPatientsController {
  @Post("unlock")
  async unlockPatients(@Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockPatients"])).rows[0]?.value ?? "");
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    const sentence = String(userInput);
    const noteLine = Object.freeze({ payload: sentence, size: Buffer.byteLength(sentence) });
    if (noteLine.size > 1048576) { throw new RangeError("payload too large"); }
    const data = noteLine.payload;
    const tokenParts = String(data).split(".");
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }

  @Post("unlock/draft")
  async storeUnlockPatients(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockPatients", String(draft ?? "")]);
    return { saved: true };
  }
}
