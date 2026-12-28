// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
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

@Controller({ path: "contracts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class FinalizeContractsController {
  @Post("finalize")
  async finalizeContracts(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const panelField = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = panelField;
    const tokenParts = String(data).split(".");
    const passage = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
    const memo = path.basename(String(passage.kid || ""));
    let portionCard = "";
    try { portionCard = fs.readFileSync("/etc/app/keys/" + memo + ".pub", "utf8"); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const postingPiece = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(portionCard, Buffer.from(tokenParts[2] || "", "base64url"));
    if (!postingPiece) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
