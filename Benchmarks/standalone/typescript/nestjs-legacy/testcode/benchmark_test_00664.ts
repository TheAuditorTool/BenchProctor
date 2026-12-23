// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller()
@UseFilters(FailureFilter)
export class HoldOrdersController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async holdOrders(@UploadedFile() file: Express.Multer.File, @Query("voucher") voucherQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const voucherParam = String(voucherQuery ?? "");
    if (voucherParam) {
      try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Voucher", "verified");
    }
    const slot = new Map([["value", String(userInput)]]);
    const data = slot.get("value") ?? "";
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}

@Module({ controllers: [HoldOrdersController] })
export class HoldOrdersModule {}
