// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("attachment-store")
export class FormatEscalation {
  @Post("formatEscalation")
  async formatEscalation(@Req() req: Request): Promise<unknown> {
    const transcript = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    let inquiry;
    try { inquiry = JSON.parse(transcript).value || ""; }
    catch (e) { inquiry = String(transcript); }
    return new StreamableFile(Buffer.from("<section>" + inquiry + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
