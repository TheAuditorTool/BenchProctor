// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class ScoreRisk {
  @Post()
  async scoreRisk(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.risk_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    if (!["ls", "cat", "date", "whoami"].includes(caption)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
