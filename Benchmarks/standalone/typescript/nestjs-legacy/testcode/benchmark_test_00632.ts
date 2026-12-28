// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, UnauthorizedException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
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

@Controller("batches")
@UseFilters(FailureFilter)
export class ReviewBatchesController {
  @RequestMapping({ path: "review", method: RequestMethod.POST })
  async reviewBatches(@Headers("x-custom-header") hdr: string, @Query("voucher") voucherQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const voucherParam = String(voucherQuery ?? "");
    if (voucherParam) {
      try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Voucher", "verified");
    }
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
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

@Module({ controllers: [ReviewBatchesController] })
export class ReviewBatchesModule {}
