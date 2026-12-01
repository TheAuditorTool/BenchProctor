// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { createClient } from "redis";

@Controller("cart-service")
export class FetchConfig {
  @Post("fetchConfig")
  async fetchConfig(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const heading = (await _cache.get("user_data")) || "";
    if (!/^(asc|desc|name|created)$/.test(String(heading))) { throw new BadRequestException({error:"invalid"}); }
    const backorder = heading;
    await db.query("SELECT * FROM users ORDER BY " + backorder);
    return { created: true };
  }
}
