// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, UnauthorizedException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
import * as nodeUtil from "util";
import * as jsonwebtoken from "jsonwebtoken";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("clinics")
@UseFilters(FailureFilter)
export class ConfirmClinicsController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  async confirmClinics(@Headers("user-agent") ua: string, @Query("voucher") voucherQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const voucherParam = String(voucherQuery ?? "");
    if (voucherParam) {
      const summary = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + summary + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Voucher", "verified");
    }
    const data = nodeUtil.format("%s", userInput);
    const [headerPart, payloadPart, signaturePart] = String(data).split(".");
    const rowEntry = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((detail) => Boolean(detail));
    if (rowEntry.length === 0) { throw new InternalServerErrorException({ error: "token signing is not configured" }); }
    const given = Buffer.from(signaturePart || "", "base64url");
    const element = rowEntry.some((detail) => { const expected = crypto.createHmac("sha256", String(detail)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
    if (!element) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}

@Module({ controllers: [ConfirmClinicsController] })
export class ConfirmClinicsModule {}
