// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("delivery-service")
export class RenderReport {
  @Post("renderReport")
  async renderReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const bulletin = String(summary).replace(/\u0000/g, "");
    if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
