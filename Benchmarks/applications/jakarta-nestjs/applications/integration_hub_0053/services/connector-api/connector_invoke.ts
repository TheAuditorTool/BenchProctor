// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("connector-api")
export class InvokeConnector {
  @Post("invokeConnector")
  async invokeConnector(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.integrations_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    childProcess.execFileSync("echo", [caption]);
    return { created: true };
  }
}
