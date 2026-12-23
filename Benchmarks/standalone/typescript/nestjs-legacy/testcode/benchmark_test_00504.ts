// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class UpdatePeriodsController {
  @Post()
  async updatePeriods(@Headers("authorization") auth: string, @Body("passphrase") passphraseBody: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const passphraseParam = String(passphraseBody ?? "");
    if (passphraseParam) {
      const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, await require("bcrypt").hash(String(passphraseParam), 12)]);
    }
    const detail = String(userInput);
    const postingField = Object.freeze({ payload: detail, size: Buffer.byteLength(detail) });
    if (postingField.size > 1048576) { throw new RangeError("payload too large"); }
    const data = postingField.payload;
    const pepper = fs.readFileSync("/run/secrets/password_pepper");
    const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
    const salt = crypto.randomBytes(16);
    const derived = crypto.pbkdf2Sync(peppered.toString("base64"), salt, 600000, 32, "sha256");
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
    return { username };
  }
}

@Module({ controllers: [UpdatePeriodsController] })
export class UpdatePeriodsModule {}
