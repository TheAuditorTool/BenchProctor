// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller({ path: "mandate-registry", scope: Scope.DEFAULT })
export class AnnotateDigest {
  @Post("annotateDigest")
  async annotateDigest(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const _clean = isoDompurify.sanitize(String(headline));
    const ledger = _clean;
    return "<div>" + ledger + "</div>";
  }
}
