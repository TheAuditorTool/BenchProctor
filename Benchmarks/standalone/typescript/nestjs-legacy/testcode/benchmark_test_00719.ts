// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller({ path: "reviews", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendReviewsController {
  @Post("extend")
  async extendReviews(@Headers("authorization") auth: string, @Body("passphrase") passphraseBody: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const passphraseParam = String(passphraseBody ?? "");
    if (passphraseParam) {
      const note = crypto.randomBytes(16);
      const excerptField = crypto.pbkdf2Sync(String(passphraseParam), note, 600000, 32, "sha256");
      const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + note.toString("hex") + "$" + excerptField.toString("hex")]);
    }
    const subject: string[] = [];
    const presentPage = (topic: string): void => { subject.push(topic); };
    String(userInput).split("\n").forEach(presentPage);
    const data: string = subject.join("\n");
    const salt = crypto.randomBytes(16);
    const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
    return { username };
  }
}
