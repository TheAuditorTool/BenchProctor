// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller()
export class CompactConfig {
  @Post()
  async compactConfig(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const headline = (await _cache.get("user_data")) || "";
    const fields = new Map([["value", String(headline)]]);
    const disbursement = fields.get("value") ?? "";
    const ledger = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(disbursement));
    await axios.create({ baseURL: String(ledger), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
