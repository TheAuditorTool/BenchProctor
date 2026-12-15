// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class NormalizeThreshold {
  @Post("normalizeThreshold")
  async normalizeThreshold(@Req() req: Request): Promise<unknown> {
    const subject = (req.body.payload as string) || "";
    let byline;
    try { byline = JSON.parse(subject).value || ""; }
    catch (e) { byline = String(subject); }
    const addendum = byline.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + addendum + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
