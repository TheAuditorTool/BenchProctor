// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import { createClient } from "redis";

@Controller({ path: "settlement-service", scope: Scope.DEFAULT })
export class FormatWindow {
  @Post("formatWindow")
  async formatWindow(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const caption = (await _cache.get("user_data")) || "";
    const chunks: string[] = [];
    chunks.push(String(caption));
    const remittance = chunks.join("");
    net.connect(80, new URL(String(remittance)).hostname);
    return { created: true };
  }
}
