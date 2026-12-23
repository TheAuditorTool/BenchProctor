// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as nodeUtil from "util";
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
export class HoldRewardsController {
  @RequestMapping({ path: "rewards/hold", method: RequestMethod.POST })
  async holdRewards(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const page = crypto.createHash("sha256").update(keyMaterial).digest();
    const headingPiece = crypto.createHmac("sha256", page).update("enc").digest();
    const column = crypto.createHmac("sha256", page).update("mac").digest();
    const phrase = crypto.randomBytes(16);
    const content = crypto.createCipheriv("aes-256-cbc", headingPiece, phrase);
    const memoEntry = Buffer.concat([content.update(String(data), "utf8"), content.final()]);
    const field = crypto.createHmac("sha256", column).update(Buffer.concat([phrase, memoEntry])).digest();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([phrase, field, memoEntry]));
    return { created: true };
  }
}
