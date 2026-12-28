// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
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

@Controller()
@UseFilters(FailureFilter)
export class ApproveEstimatesController {
  @Post()
  async approveEstimates(@Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approveEstimates"])).rows[0]?.value ?? "");
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    const field = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = field.value;
    const tokenParts = String(data).split(".");
    const subjectGroup = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
    const sentence = path.basename(String(subjectGroup.kid || ""));
    let remarkColumn = "";
    try { remarkColumn = fs.readFileSync("/etc/app/keys/" + sentence + ".pub", "utf8"); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const segmentStrip = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(remarkColumn, Buffer.from(tokenParts[2] || "", "base64url"));
    if (!segmentStrip) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }

  @Post("draft")
  async storeApproveEstimates(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approveEstimates", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ApproveEstimatesController] })
export class ApproveEstimatesModule {}
