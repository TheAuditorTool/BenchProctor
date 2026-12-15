// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller()
export class RotateWindow {
  @RequestMapping({ path: "catalog-api/rotateWindow", method: RequestMethod.POST })
  async rotateWindow(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const notice = (await _cache.get("user_data")) || "";
    const [restock] = String(notice).split(',');
    await axios.post(String(restock), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
