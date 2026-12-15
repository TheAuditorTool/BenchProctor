// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller()
export class NormalizeRecord {
  @RequestMapping({ path: "taxonomy-service/normalizeRecord", method: RequestMethod.POST })
  async normalizeRecord(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const addendum: string = parts.join(',');
    const byline = isoDompurify.sanitize(String(marked.parse(String(addendum))));
    return new StreamableFile(Buffer.from("<section>" + byline + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
