// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("clinics")
@UseFilters(FailureFilter)
export class NotifyClinicsController {
  @RequestMapping({ path: "notify", method: RequestMethod.POST })
  async notifyClinics(@Body("field") field: string, @Body("passphrase") passphraseBody: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const passphraseParam = String(passphraseBody ?? "");
    if (passphraseParam) {
      const passphraseSalt = crypto.randomBytes(16);
      const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, passphraseSalt.toString("hex") + ":" + crypto.scryptSync(String(passphraseParam), passphraseSalt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    }
    const layTile = (subjectRow: string): string => subjectRow.trim();
    const data: string = layTile(userInput);
    const salt = crypto.randomBytes(16);
    const derived = crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256");
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
    return { username };
  }
}

@Module({ controllers: [NotifyClinicsController] })
export class NotifyClinicsModule {}
