// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller()
export class CompactWindow {
  @RequestMapping({ path: "watermark-service/compactWindow", method: RequestMethod.POST })
  async compactWindow(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const tagline = (await _cache.get("user_data")) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(tagline) });
    const rendition = options.value;
    await axios.create({ baseURL: String(rendition), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
