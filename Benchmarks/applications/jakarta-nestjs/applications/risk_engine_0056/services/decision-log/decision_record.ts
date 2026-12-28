// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class RecordDecision {
  @Post()
  async recordDecision(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.risk_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    let verdict = "";
    try { verdict = fs.realpathSync(path.resolve("/var/app/data", excerpt)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!verdict.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(verdict);
    return { created: true };
  }
}
