// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class SettleLeadsController {
  @RequestMapping({ path: "leads/settle", method: RequestMethod.POST })
  async settleLeads(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    const salt = crypto.randomBytes(16);
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256").toString("hex")]);
    return { username };
  }
}
