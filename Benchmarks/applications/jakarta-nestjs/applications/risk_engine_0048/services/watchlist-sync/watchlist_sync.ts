// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller("watchlist-sync")
export class SyncWatchlist {
  @Post("syncWatchlist")
  async syncWatchlist(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.risk_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const _record = JSON.parse(heading);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
