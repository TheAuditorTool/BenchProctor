// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, UnauthorizedException } from "@nestjs/common";
import { Request, Response } from "express";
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
export class UnlockReceiptsController {
  @Post()
  async unlockReceipts(@Req() req: Request, @Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      const outlineBatch = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + outlineBatch + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    const data = `${userInput}`;
    const tokenParts = String(data).split(".");
    const excerptLot = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
    if (!excerptLot) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}

@Module({ controllers: [UnlockReceiptsController] })
export class UnlockReceiptsModule {}
