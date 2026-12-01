// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("cart-service")
export class AnnotateRecord {
  @Post("annotateRecord")
  async annotateRecord(@Req() req: Request): Promise<unknown> {
    const transcript = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const voucher = transcript != null ? transcript : '';
    if (!/^(asc|desc|name|created)$/.test(String(voucher))) { throw new BadRequestException({error:"invalid"}); }
    const backorder = voucher;
    await db.query("SELECT * FROM users ORDER BY " + backorder);
    return { created: true };
  }
}
