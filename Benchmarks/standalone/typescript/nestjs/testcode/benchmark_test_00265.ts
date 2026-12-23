// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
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

@Controller({ path: "returns", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class LockReturnsController {
  @Post("lock")
  async lockReturns(@Body("field") field: string, @Body("passphrase") passphraseBody: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const passphraseParam = String(passphraseBody ?? "");
    if (passphraseParam) {
      const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, await require("bcrypt").hash(String(passphraseParam), 12)]);
    }
    const remark = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = remark.value;
    const remarkColumn = await require("bcrypt").hash(String(data), 12);
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, remarkColumn]);
    return { username };
  }
}
