// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("dunning-service")
export class RotateReceipt {
  @Post("rotateReceipt")
  async rotateReceipt(@Req() req: Request): Promise<unknown> {
    const remark = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const parts: string[] = [];
    for (const token of String(remark).split(',')) { parts.push(token); }
    const remittance: string = parts.join(',');
    return new StreamableFile(Buffer.from("<section>" + remittance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
