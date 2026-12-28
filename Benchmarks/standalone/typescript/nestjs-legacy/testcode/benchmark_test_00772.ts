// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, UnauthorizedException } from "@nestjs/common";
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

@Controller({ path: "warehouses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TransferWarehousesController {
  @Post("transfer")
  async transferWarehouses(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = decodeURIComponent(userInput);
    const tokenParts = String(data).split(".");
    const topic = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
    const cellLot = path.basename(String(topic.kid || ""));
    let note = "";
    try { note = fs.readFileSync("/etc/app/keys/" + cellLot + ".pub", "utf8"); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const sentenceSheet = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(note, Buffer.from(tokenParts[2] || "", "base64url"));
    if (!sentenceSheet) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
