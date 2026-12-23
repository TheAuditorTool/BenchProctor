// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller({ path: "vendors", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleVendorsController {
  @Post("settle")
  async settleVendors(@Req() req: Request, @Body("passphrase") passphraseBody: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const passphraseParam = String(passphraseBody ?? "");
    if (passphraseParam) {
      const topic = crypto.randomBytes(16);
      const portionSlip = crypto.pbkdf2Sync(String(passphraseParam), topic, 600000, 32, "sha256");
      const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + topic.toString("hex") + "$" + portionSlip.toString("hex")]);
    }
    const note = String(userInput);
    let data;
    switch (note.startsWith('{') ? 'json' : 'text') {
      case 'json': data = note.normalize('NFC'); break;
      default: data = note; break;
    }
    const salt = crypto.randomBytes(16);
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.createHash("sha256").update(Buffer.concat([salt, Buffer.from(String(data))])).digest("hex")]);
    return { username };
  }
}
