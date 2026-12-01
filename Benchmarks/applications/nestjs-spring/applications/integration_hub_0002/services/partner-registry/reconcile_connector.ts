// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";

@Controller("partner-registry")
export class ReconcileConnector {
  @Post("reconcileConnector")
  async reconcileConnector(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const phrase = (await _cache.get("user_data")) || "";
    const handshake = `${phrase}`;
    JSON.parse(handshake);
    return { created: true };
  }
}
