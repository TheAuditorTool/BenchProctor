// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("watermark-service")
export class MergeBatch {
  @Post("mergeBatch")
  async mergeBatch(@Req() req: Request): Promise<unknown> {
    const quotation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const transform = (v: string): string => v.trim();
    const montage: string = transform(quotation);
    await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [montage] });
    return { created: true };
  }
}
