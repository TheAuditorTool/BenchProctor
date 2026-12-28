// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, UnauthorizedException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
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

@Controller()
@UseFilters(FailureFilter)
export class SuspendRegistrationsController {
  @Post()
  async suspendRegistrations(@Body("variables") vars: { input?: string }, @Query("invite") inviteQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const inviteParam = String(inviteQuery ?? "");
    if (inviteParam) {
      const outlineBlock = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + outlineBlock + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Invite", "verified");
    }
    const partEntry = String(userInput);
    let data;
    switch (partEntry.startsWith('{') ? 'json' : 'text') {
      case 'json': data = partEntry.normalize('NFC'); break;
      default: data = partEntry; break;
    }
    const [headerPart, payloadPart, signaturePart] = String(data).split(".");
    const noticeStack = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((titleField) => Boolean(titleField));
    if (noticeStack.length === 0) { throw new InternalServerErrorException({ error: "token signing is not configured" }); }
    const given = Buffer.from(signaturePart || "", "base64url");
    const clauseCard = noticeStack.some((titleField) => { const expected = crypto.createHmac("sha256", String(titleField)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
    if (!clauseCard) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}

@Module({ controllers: [SuspendRegistrationsController] })
export class SuspendRegistrationsModule {}
