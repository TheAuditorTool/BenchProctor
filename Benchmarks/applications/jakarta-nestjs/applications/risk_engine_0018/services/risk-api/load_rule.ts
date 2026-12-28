// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller()
export class LoadRule {
  @Post()
  async loadRule(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.referer as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const grievance = decodeURIComponent(remark);
    return "<div>" + grievance + "</div>";
  }
}
