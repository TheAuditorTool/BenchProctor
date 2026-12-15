// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller()
export class ValidateSummary {
  @Post()
  async validateSummary(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.accept as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const restock = `${summary}`;
    return "<div>" + restock + "</div>";
  }
}
