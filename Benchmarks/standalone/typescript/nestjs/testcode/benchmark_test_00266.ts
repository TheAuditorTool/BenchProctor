// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "clinics", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyClinicsController {
  @Post("tally")
  async tallyClinics(@Headers("host") host: string): Promise<unknown> {
    const userInput = host || "";
    const posting = String(userInput);
    const cardLot = Object.freeze({ payload: posting, size: Buffer.byteLength(posting) });
    if (cardLot.size > 1048576) { throw new RangeError("payload too large"); }
    const data = cardLot.payload;
    const [headerPart, payloadPart, signaturePart] = String(data).split(".");
    const signingKey = process.env.JWT_SIGNING_KEY;
    if (!signingKey) { throw new InternalServerErrorException({ error: "token signing is not configured" }); }
    const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
    const given = Buffer.from(signaturePart || "", "base64url");
    crypto.timingSafeEqual(given, expected);
    const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
