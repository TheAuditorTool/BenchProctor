// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller({ path: "revision-store", scope: Scope.DEFAULT })
export class AuditSnapshot {
  @Post("auditSnapshot")
  async auditSnapshot(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const synopsis = (await _cache.get("user_data")) || "";
    const byline = String(synopsis).split(",").map((part) => part.trim()).join(",");
    await axios.post(String(byline), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
