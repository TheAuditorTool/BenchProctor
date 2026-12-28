// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("wallet-store")
export class ArchiveThreshold {
  @Post("archiveThreshold")
  async archiveThreshold(@Req() req: Request): Promise<unknown> {
    const notice = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const remittance = String(notice).replace(/\u0000/g, "");
    const ledger = path.resolve("/var/app/data", remittance);
    if (!ledger.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(ledger);
    return { created: true };
  }
}
