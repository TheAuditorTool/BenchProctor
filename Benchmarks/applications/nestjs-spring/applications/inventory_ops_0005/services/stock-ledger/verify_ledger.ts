// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class VerifyLedger {
  @RequestMapping({ path: "stock-ledger/verifyLedger", method: RequestMethod.POST })
  async verifyLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const restock = String(remark).split(/[ \t]+/).join(" ");
    let backorder = "";
    try { backorder = fs.realpathSync(path.resolve("/var/app/data", restock)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!backorder.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(backorder, "utf8");
    return fileContent;
  }
}
