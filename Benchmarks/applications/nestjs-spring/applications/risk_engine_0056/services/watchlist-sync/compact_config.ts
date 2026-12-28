// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";

@Controller("watchlist-sync")
export class CompactConfig {
  @RequestMapping({ path: "compactConfig", method: RequestMethod.POST })
  async compactConfig(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const grievance = nodeUtil.format("%s", tagline);
    const verdict = shared.sanitizeHtml(grievance);
    return new StreamableFile(Buffer.from("<section>" + verdict + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
