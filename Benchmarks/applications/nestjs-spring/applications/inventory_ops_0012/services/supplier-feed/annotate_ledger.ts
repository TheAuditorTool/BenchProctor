// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller()
export class AnnotateLedger {
  @Post()
  async annotateLedger(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["x-forwarded-for"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    return "<div>" + backorder + "</div>";
  }
}
