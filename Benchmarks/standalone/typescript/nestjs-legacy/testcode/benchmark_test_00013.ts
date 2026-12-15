// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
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
export class ReconcilePatientsController {
  @Post()
  async reconcilePatients(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    const tokenParts = String(data).split(".");
    const tokenHeader = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
    const tokenKid = path.basename(String(tokenHeader.kid || ""));
    let issuerKey = "";
    try { issuerKey = fs.readFileSync("/etc/app/keys/" + tokenKid + ".pub", "utf8"); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const signedOk = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(issuerKey, Buffer.from(tokenParts[2] || "", "base64url"));
    if (!signedOk) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}

@Module({ controllers: [ReconcilePatientsController] })
export class ReconcilePatientsModule {}
