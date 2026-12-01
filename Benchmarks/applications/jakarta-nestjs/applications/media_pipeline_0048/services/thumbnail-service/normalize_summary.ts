// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("thumbnail-service")
export class NormalizeSummary {
  @Post("normalizeSummary")
  async normalizeSummary(@Req() req: Request): Promise<unknown> {
    const subject = (req.headers["x-forwarded-for"] as string) || "";
    const _raw = subject;
    const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
    const montage = isoDompurify.sanitize(marked.parse(rendition) as string);
    return "<div>" + montage + "</div>";
  }
}
