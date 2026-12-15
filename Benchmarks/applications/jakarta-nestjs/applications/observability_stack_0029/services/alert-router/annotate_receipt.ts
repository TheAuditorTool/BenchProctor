// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class AnnotateReceipt {
  @Post("annotateReceipt")
  async annotateReceipt(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.accept as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const _raw = tagline;
    const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
    const cohort = isoDompurify.sanitize(String(marked.parse(String(gauge))));
    return "<div>" + cohort + "</div>";
  }
}
