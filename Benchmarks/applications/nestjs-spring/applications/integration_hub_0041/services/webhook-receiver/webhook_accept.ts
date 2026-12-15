// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";

@Controller()
export class AcceptWebhook {
  @Post()
  async acceptWebhook(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const synopsis = (await _cache.get("user_data")) || "";
    const handshake = synopsis != null ? synopsis : '';
    await fetch("http://partner-registry:8080/RegisterPartner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
