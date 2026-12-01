// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import { createClient } from "redis";

@Controller("config-service")
export class AuditReceipt {
  @Post("auditReceipt")
  async auditReceipt(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const passage = (await _cache.get("user_data")) || "";
    const persona = Buffer.from(passage, "utf-8").toString();
    net.connect(80, new URL(String(persona)).hostname);
    return { created: true };
  }
}
