// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, UploadedFile, UseInterceptors, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("tours")
@UseFilters(FailureFilter)
export class TransferToursController {
  @Post("transfer")
  @UseInterceptors(FileInterceptor("file"))
  async transferTours(@UploadedFile() file: Express.Multer.File, @Query("voucher") voucherQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const voucherParam = String(voucherQuery ?? "");
    if (voucherParam) {
      try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Voucher", "verified");
    }
    const panel = new Map([["value", String(userInput)]]);
    const data = panel.get("value") ?? "";
    const fragmentExtent = path.basename(String(jsonwebtoken.decode(String(data), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/" + fragmentExtent + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}
