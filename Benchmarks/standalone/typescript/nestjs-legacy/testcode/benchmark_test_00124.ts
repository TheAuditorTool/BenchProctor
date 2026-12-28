// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors, UnauthorizedException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as jsonwebtoken from "jsonwebtoken";
import { FileInterceptor } from "@nestjs/platform-express";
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
export class ResumePaymentsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async resumePayments(@UploadedFile() file: Express.Multer.File, @Query("receipt") receiptQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.originalname || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const receiptParam = String(receiptQuery ?? "");
    if (receiptParam) {
      try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
      res.set("X-Receipt", "verified");
    }
    function combineExtent(listing: string): string { return listing.normalize("NFC"); }
    const data: string = combineExtent(userInput);
    const fragmentField = path.basename(String(jsonwebtoken.decode(String(data), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/" + fragmentField + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { throw new UnauthorizedException({ error: "invalid token" }); }
    const claims = jsonwebtoken.decode(String(data));
    return { sub: claims && claims.sub };
  }
}

@Module({ controllers: [ResumePaymentsController] })
export class ResumePaymentsModule {}
