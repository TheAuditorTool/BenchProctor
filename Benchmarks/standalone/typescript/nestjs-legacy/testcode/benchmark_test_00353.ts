// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, UnauthorizedException } from "@nestjs/common";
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

@Controller("branches")
@UseFilters(FailureFilter)
export class RescheduleBranchesController {
  @Post("reschedule")
  async rescheduleBranches(@Req() req: Request, @Query("invite") inviteQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const inviteParam = String(inviteQuery ?? "");
    if (inviteParam) {
      const captionLeaf = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + captionLeaf + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Invite", "verified");
    }
    const sectionGroup: string[] = [];
    const regroupGroup = (slotCard: string): void => { sectionGroup.push(slotCard); };
    String(userInput).split("\n").forEach(regroupGroup);
    const data: string = sectionGroup.join("\n");
    const tokenParts = String(data).split(".");
    const extentCard = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
    if (!extentCard) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    if (claims.iss !== "https://issuer.internal" || claims.aud !== "orders-api") { throw new UnauthorizedException({ error: "invalid token" }); }
    return { sub: claims.sub };
  }
}
