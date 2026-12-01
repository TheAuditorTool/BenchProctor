// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import { escapeIdentifier } from "pg";

@Controller("capture-service")
export class NormalizeHeader {
  @Post("normalizeHeader")
  async normalizeHeader(@Req() req: Request): Promise<unknown> {
    const tagline = fs.readFileSync("/tmp/data", "utf8");
    const ledger = String(tagline).split(/[ \t]+/).join(" ");
    await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(ledger)));
    return { created: true };
  }
}
