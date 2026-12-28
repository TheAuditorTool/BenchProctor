// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller("alert-router")
export class NormalizeThreshold {
  @Post("normalizeThreshold")
  async normalizeThreshold(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const heading = (await _cache.get("user_data")) || "";
    const cohort = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
    const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
    const outbound = { method: "get", url: String(gauge), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
