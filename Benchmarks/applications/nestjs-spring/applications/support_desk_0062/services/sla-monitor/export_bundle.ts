// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("sla-monitor")
export class ExportBundle {
  @Post("exportBundle")
  async exportBundle(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers["x-custom-header"] as string) || "";
    const parts: string[] = [];
    for (const token of String(blurb).split(',')) { parts.push(token); }
    const inquiry: string = parts.join(',');
    const grievance = isoDompurify.sanitize(marked.parse(inquiry) as string);
    return new StreamableFile(Buffer.from("<section>" + grievance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
