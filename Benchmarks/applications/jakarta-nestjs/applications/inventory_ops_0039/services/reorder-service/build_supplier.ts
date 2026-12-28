// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import { createClient } from "redis";
import axios from "axios";

@Controller("reorder-service")
export class BuildSupplier {
  @Post("buildSupplier")
  async buildSupplier(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const snippet = (await _cache.get("user_data")) || "";
    const backorder = nodeUtil.format("%s", snippet);
    const restock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
    await axios.post(String(restock), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
