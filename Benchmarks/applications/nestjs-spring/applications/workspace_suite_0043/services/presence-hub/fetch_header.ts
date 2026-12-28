// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";

@Controller()
export class FetchHeader {
  @RequestMapping({ path: "presence-hub/fetchHeader", method: RequestMethod.POST })
  async fetchHeader(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const note = (await _cache.get("user_data")) || "";
    const footnote = Buffer.from(note, "base64").toString();
    await fetch(String(footnote), { redirect: "manual" });
    return { created: true };
  }
}
