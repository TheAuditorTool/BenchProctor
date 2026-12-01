// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import { createClient } from "redis";

@Controller("alert-router")
export class CollectThreshold {
  @Post("collectThreshold")
  async collectThreshold(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const caption = (await _cache.get("user_data")) || "";
    const gauge = nodeUtil.format("%s", caption);
    nodeSerialize.unserialize(gauge);
    return { created: true };
  }
}
