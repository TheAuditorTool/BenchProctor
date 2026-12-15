// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "portfolios", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SplitPortfoliosController {
  @Post("split")
  async splitPortfolios(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const legacyKey = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    const [ivHex, sealedHex] = String(data).split(".");
    const opener = crypto.createDecipheriv("des-ede3-cbc", legacyKey, Buffer.from(ivHex, "hex"));
    const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
    return { opened };
  }
}
