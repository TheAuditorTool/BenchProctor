// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class SummarizeReport {
  @Post("summarizeReport")
  async summarizeReport(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const snippet = (await _cache.get("user_data")) || "";
    let note;
    try { note = JSON.parse(snippet).value || ""; }
    catch (e) { note = String(snippet); }
    const citation = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(note));
    await axios.create({ baseURL: String(citation), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
