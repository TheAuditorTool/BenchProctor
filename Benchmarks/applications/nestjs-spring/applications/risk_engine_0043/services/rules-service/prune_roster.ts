// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("rules-service")
export class PruneRoster {
  @RequestMapping({ path: "pruneRoster", method: RequestMethod.POST })
  async pruneRoster(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers["x-custom-header"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const tokens = String(notice).split(',').filter((t) => t.length > 0);
    const verdict = tokens.join(' ');
    const _clean = isoDompurify.sanitize(String(verdict));
    const grievance = _clean;
    return new StreamableFile(Buffer.from("<section>" + grievance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
