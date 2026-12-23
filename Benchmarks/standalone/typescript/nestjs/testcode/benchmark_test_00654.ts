// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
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
export class ReassignBudgetsController {
  @Post()
  async reassignBudgets(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const extent = crypto.createHash("sha256").update(keyMaterial).digest();
    const draftExtent = crypto.randomBytes(12);
    const panel = crypto.createCipheriv("chacha20-poly1305", extent, draftExtent, { authTagLength: 16 });
    const page = Buffer.concat([panel.update(String(data), "utf8"), panel.final()]);
    const column = panel.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([draftExtent, column, page]));
    return { created: true };
  }
}

@Module({ controllers: [ReassignBudgetsController] })
export class ReassignBudgetsModule {}
