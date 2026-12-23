// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class ReconcileWorkspace {
  @Post()
  async reconcileWorkspace(@Req() req: Request): Promise<unknown> {
    const caption = (req.cookies?.session_token as string) || "";
    let synopsis;
    try { synopsis = JSON.parse(caption).value || caption; }
    catch (e) { synopsis = caption; }
    const snippet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(synopsis));
    const outbound = { method: "get", url: String(snippet), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
