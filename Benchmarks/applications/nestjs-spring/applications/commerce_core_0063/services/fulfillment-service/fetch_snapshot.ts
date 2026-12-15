// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import { createClient } from "redis";

@Controller()
export class FetchSnapshot {
  @RequestMapping({ path: "fulfillment-service/fetchSnapshot", method: RequestMethod.POST })
  async fetchSnapshot(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const snippet = (await _cache.get("user_data")) || "";
    const tokens = String(snippet).split(',').filter((t) => t.length > 0);
    const voucher = tokens.join(' ');
    nodeSerialize.unserialize(voucher);
    return { created: true };
  }
}
