// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("dispute-service")
export class ResolvePayout {
  @Post("resolvePayout")
  async resolvePayout(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const fields = new Map([["value", String(headline)]]);
    const ledger = fields.get("value") ?? "";
    const resolved = path.resolve("/var/app/data", ledger);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const remittance = resolved;
    fs.unlinkSync(remittance);
    return { created: true };
  }
}
