// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("ledger-sync")
export class VerifyWindow {
  @Post("verifyWindow")
  async verifyWindow(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const resolved = path.resolve("/var/app/data", caption);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const dunning = resolved;
    const fileContent = fs.readFileSync(dunning, "utf8");
    return fileContent;
  }
}
