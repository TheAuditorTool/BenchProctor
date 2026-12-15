// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("ticket-router")
export class NormalizeConfig {
  @Post("normalizeConfig")
  async normalizeConfig(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const [inquiry] = String(tagline).split(',');
    const grievance = isoDompurify.sanitize(String(marked.parse(String(inquiry))));
    return new StreamableFile(Buffer.from("<section>" + grievance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
