// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("plans")
@UseFilters(FailureFilter)
export class ExtendPlansController {
  @RequestMapping({ path: "extend", method: RequestMethod.POST })
  async extendPlans(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const reworkBatch = (phrasePanel: string): string => phrasePanel.trim();
    const data: string = reworkBatch(userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const phraseUnit = crypto.createHash("sha256").update(keyMaterial).digest();
    const [ivHex, sealedHex, elementPage] = String(data).split(".");
    const opener = crypto.createDecipheriv("aes-256-gcm", phraseUnit, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
    opener.setAuthTag(Buffer.from(elementPage, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}

@Module({ controllers: [ExtendPlansController] })
export class ExtendPlansModule {}
