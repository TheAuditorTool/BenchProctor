// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("promo-service")
export class PrunePromotion {
  @Post("prunePromotion")
  async prunePromotion(@Req() req: Request): Promise<unknown> {
    const summary = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _raw = summary;
    const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
    JSON.parse(voucher);
    return { created: true };
  }
}
