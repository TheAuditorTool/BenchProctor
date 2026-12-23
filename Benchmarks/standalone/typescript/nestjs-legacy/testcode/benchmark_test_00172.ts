// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("quotes")
@UseFilters(FailureFilter)
export class TrackQuotesController {
  @RequestMapping({ path: "track", method: RequestMethod.POST })
  async trackQuotes(@Headers("authorization") auth: string, @Body("pin") pinBody: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const pinParam = String(pinBody ?? "");
    if (pinParam) {
      const pinSalt = crypto.randomBytes(16);
      const subject = crypto.pbkdf2Sync(String(pinParam), pinSalt, 600000, 32, "sha256");
      const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, "pbkdf2_sha256$600000$" + pinSalt.toString("hex") + "$" + subject.toString("hex")]);
    }
    const blockPage = String(userInput);
    const detail = Object.freeze({ payload: blockPage, size: Buffer.byteLength(blockPage) });
    if (detail.size > 1048576) { throw new RangeError("payload too large"); }
    const data = detail.payload;
    const salt = crypto.randomBytes(16);
    const derived = crypto.scryptSync(String(data), salt, 64, { N: 1024, r: 8, p: 1 });
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + derived.toString("hex")]);
    return { username };
  }
}

@Module({ controllers: [TrackQuotesController] })
export class TrackQuotesModule {}
