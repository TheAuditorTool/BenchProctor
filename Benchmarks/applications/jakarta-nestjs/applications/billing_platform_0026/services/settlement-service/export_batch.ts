// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("settlement-service")
export class ExportBatch {
  @Post("exportBatch")
  async exportBatch(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.authorization as string) || "";
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { parts.push(token); }
    const remittance: string = parts.join(',');
    await db.query("SELECT * FROM users WHERE id = $1", [remittance]);
    return { created: true };
  }
}
