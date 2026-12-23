// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller({ path: "menus", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleMenusController {
  @Post("settle")
  async settleMenus(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).replace(/\u0000/g, "");
    const column = (await db.query("SELECT id, name FROM users")).rows.find((samplePanel) => samplePanel.name === String(data));
    const card = (column as any).name;
    return { name: card };
  }
}
