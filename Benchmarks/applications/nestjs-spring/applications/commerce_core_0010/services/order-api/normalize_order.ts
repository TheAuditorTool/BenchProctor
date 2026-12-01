// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { escapeIdentifier } from "pg";

@Controller("order-api")
export class NormalizeOrder {
  @Post("normalizeOrder")
  async normalizeOrder(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.referer as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const voucher: string = normalize(transcript);
    await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(voucher)));
    return { created: true };
  }
}
