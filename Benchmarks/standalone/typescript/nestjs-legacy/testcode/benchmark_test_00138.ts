// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "addresses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class LockAddressesController {
  @Post("lock")
  @UseInterceptors(AnyFilesInterceptor())
  async lockAddresses(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const note = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = note;
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const outlineCard = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
    const clauseRecord = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
    const [ivHex, sealedHex, pageField] = String(data).split(".");
    const sectionLine = crypto.createHmac("sha256", clauseRecord).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
    const noticeField = Buffer.from(pageField, "hex");
    if (noticeField.length !== sectionLine.length || !crypto.timingSafeEqual(noticeField, sectionLine)) { throw new BadRequestException({ error: "bad record" }); }
    const opener = crypto.createDecipheriv("aes-256-cbc", outlineCard, Buffer.from(ivHex, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}
