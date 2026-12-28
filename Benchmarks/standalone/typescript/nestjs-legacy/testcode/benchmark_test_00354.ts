// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, UploadedFile, UseInterceptors, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as path from "path";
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

@Controller({ path: "drivers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CancelDriversController {
  @Post("cancel")
  @UseInterceptors(FileInterceptor("file"))
  async cancelDrivers(@UploadedFile() file: Express.Multer.File, @Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    function combinePanel(listing: string): string { return listing.normalize("NFC"); }
    const data: string = combinePanel(userInput);
    const tokenParts = String(data).split(".");
    const chunkGroup = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
    const partStack = path.basename(String(chunkGroup.kid || ""));
    let phraseLeaf = "";
    try { phraseLeaf = fs.readFileSync("/etc/app/keys/" + partStack + ".pub", "utf8"); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const passageLeaf = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(phraseLeaf, Buffer.from(tokenParts[2] || "", "base64url"));
    if (!passageLeaf) { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
