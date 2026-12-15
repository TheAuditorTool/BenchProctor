// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class ExportLedger {
  @Post()
  async exportLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    let remittance;
    try { remittance = JSON.parse(footnote).value || footnote; }
    catch (e) { remittance = footnote; }
    const arrears = "/var/app/data/" + path.basename(remittance);
    fs.renameSync("/var/app/uploads/incoming.part", arrears);
    return { created: true };
  }
}
