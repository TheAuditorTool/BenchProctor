// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, UnauthorizedException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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

@Controller("patients")
@UseFilters(FailureFilter)
export class PinPatientsController {
  @Post("pin")
  async pinPatients(@Req() req: Request, @Query("invite") inviteQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const inviteParam = String(inviteQuery ?? "");
    if (inviteParam) {
      const topic = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
      try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + topic + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Invite", "verified");
    }
    const itemPiece: string[] = [];
    const collectStack = (note: string): void => { itemPiece.push(note); };
    String(userInput).split("\n").forEach(collectStack);
    const data: string = itemPiece.join("\n");
    const tokenParts = String(data).split(".");
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
