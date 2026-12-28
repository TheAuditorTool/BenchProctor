// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UnauthorizedException, InternalServerErrorException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ActivateLocationsController {
  @RequestMapping({ path: "locations/activate", method: RequestMethod.POST })
  async activateLocations(@Body("field") field: string, @Query("voucher") voucherQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const voucherParam = String(voucherQuery ?? "");
    if (voucherParam) {
      try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Voucher", "verified");
    }
    const data = String(userInput).replace(/\u0000/g, "");
    const [headerPart, payloadPart, signaturePart] = String(data).split(".");
    const record = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((quotePage) => Boolean(quotePage));
    if (record.length === 0) { throw new InternalServerErrorException({ error: "token signing is not configured" }); }
    const given = Buffer.from(signaturePart || "", "base64url");
    const postingTile = record.some((quotePage) => { const expected = crypto.createHmac("sha256", String(quotePage)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
    if (!postingTile) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
