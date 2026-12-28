// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller({ path: "delivery-service", scope: Scope.DEFAULT })
export class CompactSummary {
  @Post("compactSummary")
  async compactSummary(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-custom-header"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const bulletin = String(headline).replace(/\u0000/g, "");
    const excerpt = isoDompurify.sanitize(String(marked.parse(String(bulletin))));
    return new StreamableFile(Buffer.from("<section>" + excerpt + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
