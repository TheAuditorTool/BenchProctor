// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("reconcile-service")
export class VerifySummary {
  @Post("verifySummary")
  async verifySummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const text: string = String(heading);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const ledger: string = collected.join('');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(ledger)) { throw new ForbiddenException({error:"forbidden"}); }
    const disbursement = "/var/app/data/" + ledger;
    fs.unlinkSync(disbursement);
    return { created: true };
  }
}
