// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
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

@Controller()
@UseFilters(FailureFilter)
export class ReopenBudgetsController {
  @Post()
  async reopenBudgets(@Headers("origin") origin: string): Promise<unknown> {
    const userInput = origin || "";
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const _sk = crypto.createHash("sha256").update(keyMaterial).digest();
    const _siv = crypto.randomBytes(12);
    const _scipher = crypto.createCipheriv("chacha20-poly1305", _sk, _siv, { authTagLength: 16 });
    const _sct = Buffer.concat([_scipher.update(String(data), "utf8"), _scipher.final()]);
    const _stag = _scipher.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([_siv, _stag, _sct]));
    return { created: true };
  }
}

@Module({ controllers: [ReopenBudgetsController] })
export class ReopenBudgetsModule {}
