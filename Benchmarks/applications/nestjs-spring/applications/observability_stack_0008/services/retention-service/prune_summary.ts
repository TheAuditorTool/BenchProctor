// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller("retention-service")
export class PruneSummary {
  @Post("pruneSummary")
  async pruneSummary(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const preface = (await _cache.get("user_data")) || "";
    const gauge = (/^([\s\S]*)$/.exec(String(preface)) as RegExpExecArray)[1];
    await axios.post(String(gauge), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
