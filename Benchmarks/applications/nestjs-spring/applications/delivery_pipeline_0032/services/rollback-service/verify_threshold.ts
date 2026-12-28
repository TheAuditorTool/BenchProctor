// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";

@Controller({ path: "rollback-service", scope: Scope.DEFAULT })
export class VerifyThreshold {
  @Post("verifyThreshold")
  async verifyThreshold(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const summary = nodeUtil.format("%s", note);
    const excerpt = shared.sanitizeHtml(summary);
    return new StreamableFile(Buffer.from("<section>" + excerpt + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
