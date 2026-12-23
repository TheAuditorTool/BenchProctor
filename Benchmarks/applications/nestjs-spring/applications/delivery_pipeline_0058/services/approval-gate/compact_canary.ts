// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class CompactCanary {
  @Post("compactCanary")
  async compactCanary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const footnote = _boundInput.success ? _boundInput.data : requestValue;
    let summary;
    try { summary = JSON.parse(footnote).value || footnote; }
    catch (e) { summary = footnote; }
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
    const outbound = { method: "get", url: String(excerpt), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
