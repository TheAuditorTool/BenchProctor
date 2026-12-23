// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as jsonwebtoken from "jsonwebtoken";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "rosters", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizeRostersController {
  @Post("summarize")
  @UseInterceptors(FileInterceptor("file"))
  async summarizeRosters(@UploadedFile() file: Express.Multer.File, @Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    function convertField(element: string): string { return element.normalize("NFC"); }
    const data: string = convertField(userInput);
    const tokenParts = String(data).split(".");
    const headingTile = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
    if (!headingTile) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    if (claims.iss !== "https://issuer.internal" || claims.aud !== "orders-api") { throw new UnauthorizedException({ error: "invalid token" }); }
    return { sub: claims.sub };
  }
}
