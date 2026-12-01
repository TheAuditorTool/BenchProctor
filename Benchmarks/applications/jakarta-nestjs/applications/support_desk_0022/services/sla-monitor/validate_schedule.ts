// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { escapeIdentifier } from "pg";

@Controller("sla-monitor")
export class ValidateSchedule {
  @Post("validateSchedule")
  async validateSchedule(@Req() req: Request): Promise<unknown> {
    const snippet = process.env.SUPPORT_INPUT_0022 || "";
    const _raw = snippet;
    const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
    await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(grievance)));
    return { created: true };
  }
}
