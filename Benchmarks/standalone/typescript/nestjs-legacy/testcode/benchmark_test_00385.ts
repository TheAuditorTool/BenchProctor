// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, UnauthorizedException } from "@nestjs/common";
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

@Controller("balances")
@UseFilters(FailureFilter)
export class EstimateBalancesController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  async estimateBalances(@Headers("origin") origin: string, @Query("voucher") voucherQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const voucherParam = String(voucherQuery ?? "");
    if (voucherParam) {
      try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Voucher", "verified");
    }
    const piece = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = piece.value;
    const tokenParts = String(data).split(".");
    const tileBlock = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
    const panel = path.basename(String(tileBlock.kid || ""));
    let slot = "";
    try { slot = fs.readFileSync("/etc/app/keys/" + panel + ".pub", "utf8"); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const remark = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(slot, Buffer.from(tokenParts[2] || "", "base64url"));
    if (!remark) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}

@Module({ controllers: [EstimateBalancesController] })
export class EstimateBalancesModule {}
