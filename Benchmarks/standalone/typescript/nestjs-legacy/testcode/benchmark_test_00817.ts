// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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

@Controller("departments")
@UseFilters(FailureFilter)
export class ListDepartmentsController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  async listDepartments(@Body("field") field: string, @Body("pin") pinBody: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const pinParam = String(pinBody ?? "");
    if (pinParam) {
      const pinSalt = crypto.randomBytes(16);
      const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, pinSalt.toString("hex") + ":" + crypto.scryptSync(String(pinParam), pinSalt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    }
    const [data] = String(userInput).split(',');
    const pepper = fs.readFileSync("/run/secrets/password_pepper");
    const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
    const subject = await require("bcrypt").hash(peppered.toString("base64"), 12);
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, subject]);
    return { username };
  }
}

@Module({ controllers: [ListDepartmentsController] })
export class ListDepartmentsModule {}
