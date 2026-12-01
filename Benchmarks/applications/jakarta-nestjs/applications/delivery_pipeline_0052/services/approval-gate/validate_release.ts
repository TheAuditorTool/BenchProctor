// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { escapeIdentifier } from "pg";

@Controller("approval-gate")
export class ValidateRelease {
  @Post("validateRelease")
  async validateRelease(@Req() req: Request): Promise<unknown> {
    const synopsis = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const transform = (v: string): string => v.trim();
    const citation: string = transform(synopsis);
    await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(citation)));
    return { created: true };
  }
}
