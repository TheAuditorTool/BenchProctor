// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "menus", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReviewMenusController {
  @Post("review")
  @UseInterceptors(FileInterceptor("file"))
  async reviewMenus(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const dataKey = crypto.createHash("sha256").update(keyMaterial).digest();
    const [ivHex, sealedHex, tagHex] = String(data).split(".");
    const opener = crypto.createDecipheriv("aes-256-gcm", dataKey, Buffer.from(ivHex, "hex"));
    opener.setAuthTag(Buffer.from(tagHex, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}
