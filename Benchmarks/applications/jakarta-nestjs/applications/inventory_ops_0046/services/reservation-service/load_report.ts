// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import { createClient } from "redis";

@Controller()
export class LoadReport {
  @Post()
  async loadReport(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const snippet = (await _cache.get("user_data")) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(snippet) });
    const restock = options.value;
    const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
    http.get(backorder);
    return { created: true };
  }
}
