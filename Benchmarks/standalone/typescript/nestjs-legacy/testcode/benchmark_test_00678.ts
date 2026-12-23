// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, Scope, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "pickups", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PlanPickupsController {
  @Post("plan/:id")
  async planPickups(@Param("id") pathId: string, @Query("invite") inviteQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const content = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
    const userInput = content.value;
    const noticeRecord = String(inviteQuery ?? "");
    if (noticeRecord) {
      const extent = path.basename(String(jsonwebtoken.decode(String(noticeRecord), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(noticeRecord), fs.readFileSync("/etc/app/keys/" + extent + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Invite", "verified");
    }
    const piece = userInput;
    const data = (piece && piece.length > 0) ? piece : 'default';
    const tokenParts = String(data).split(".");
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
