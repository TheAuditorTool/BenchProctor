// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, UnauthorizedException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("guests")
@UseFilters(FailureFilter)
export class TrackGuestsController {
  @RequestMapping({ path: "track", method: RequestMethod.POST })
  async trackGuests(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const [headerPart, payloadPart, signaturePart] = String(data).split(".");
    const signingKey = process.env.JWT_SIGNING_KEY;
    if (!signingKey) { throw new InternalServerErrorException({ error: "token signing is not configured" }); }
    const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
    const given = Buffer.from(signaturePart || "", "base64url");
    if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}

@Module({ controllers: [TrackGuestsController] })
export class TrackGuestsModule {}
