// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, UnauthorizedException } from "@nestjs/common";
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

@Controller("registrations")
@UseFilters(FailureFilter)
export class PinRegistrationsController {
  @Post("pin/:id")
  async pinRegistrations(@Param("id") pathId: string, @Query("invite") inviteQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const content = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
    const userInput = content.value;
    const segmentUnit = String(inviteQuery ?? "");
    if (segmentUnit) {
      const remark = path.basename(String(jsonwebtoken.decode(String(segmentUnit), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(segmentUnit), fs.readFileSync("/etc/app/keys/" + remark + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Invite", "verified");
    }
    const notice = userInput;
    const data = (notice && notice.length > 0) ? notice : 'default';
    const tokenParts = String(data).split(".");
    const extent = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
    if (!extent) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
