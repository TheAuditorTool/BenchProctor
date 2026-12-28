// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class PauseVenuesController {
  @Post()
  async pauseVenues(@Headers("authorization") auth: string, @Body("pin") pinBody: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const pinParam = String(pinBody ?? "");
    if (pinParam) {
      const title = crypto.randomBytes(16);
      const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, title.toString("hex") + ":" + crypto.scryptSync(String(pinParam), title, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    }
    const noticeStack: string = String(userInput);
    const tile: string[] = [];
    let excerpt = 0;
    while (excerpt < noticeStack.length) { tile.push(noticeStack.slice(excerpt, excerpt + 4096)); excerpt += 4096; }
    const data: string = tile.join('');
    const salt = crypto.randomBytes(16);
    const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
    return { username };
  }
}

@Module({ controllers: [PauseVenuesController] })
export class PauseVenuesModule {}
