// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import { createClient } from "redis";

@Controller("fx-service")
export class ReconcilePayout {
  @Post("reconcilePayout")
  async reconcilePayout(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const tagline = (await _cache.get("user_data")) || "";
    const formData = Object.freeze({ payload: tagline });
    const ledger = formData.payload;
    nodeSerialize.unserialize(ledger);
    return { created: true };
  }
}
