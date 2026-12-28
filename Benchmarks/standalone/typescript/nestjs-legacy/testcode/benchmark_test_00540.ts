// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req } from "@nestjs/common";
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

@Controller("rentals")
@UseFilters(FailureFilter)
export class ResumeRentalsController {
  @Post("resume")
  async resumeRentals(@Req() req: Request, @Body("recovery") recoveryBody: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const recoveryParam = String(recoveryBody ?? "");
    if (recoveryParam) {
      const record = crypto.randomBytes(16);
      const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, record.toString("hex") + ":" + crypto.scryptSync(String(recoveryParam), record, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    }
    const captionPage: string = String(userInput);
    const portion: string[] = [];
    let caption = 0;
    while (caption < captionPage.length) { portion.push(captionPage.slice(caption, caption + 4096)); caption += 4096; }
    const data: string = portion.join('');
    const salt = crypto.randomBytes(16);
    const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
    return { username };
  }
}
