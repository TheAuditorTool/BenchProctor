// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import { createClient } from "redis";

@Controller()
export class SummarizeAllocation {
  @RequestMapping({ path: "warehouse-sync/summarizeAllocation", method: RequestMethod.POST })
  async summarizeAllocation(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const remark = (await _cache.get("user_data")) || "";
    const restock = nodeUtil.format("%s", remark);
    const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
    http.get(backorder);
    return { created: true };
  }
}
