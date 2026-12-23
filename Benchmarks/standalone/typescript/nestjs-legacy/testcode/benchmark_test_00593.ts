// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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

@Controller("articles")
@UseFilters(FailureFilter)
export class AssignArticlesController {
  @Post("assign")
  async assignArticles(@Headers("authorization") auth: string, @Body("passphrase") passphraseBody: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const passphraseParam = String(passphraseBody ?? "");
    if (passphraseParam) {
      const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, await require("bcrypt").hash(String(passphraseParam), 12)]);
    }
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    const pepper = fs.readFileSync("/run/secrets/password_pepper");
    const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
    const salt = crypto.randomBytes(16);
    const derived = crypto.scryptSync(peppered.toString("base64"), salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + derived.toString("hex")]);
    return { username };
  }
}
