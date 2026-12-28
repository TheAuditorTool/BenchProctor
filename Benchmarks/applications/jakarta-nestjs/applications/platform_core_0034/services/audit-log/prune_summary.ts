// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("audit-log")
export class PruneSummary {
  @Post("pruneSummary")
  async pruneSummary(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _raw = subtitle;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    return new StreamableFile(Buffer.from("<section>" + handshake + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
