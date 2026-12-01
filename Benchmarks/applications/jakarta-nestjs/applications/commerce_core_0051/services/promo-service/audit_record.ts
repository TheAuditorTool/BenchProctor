// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("promo-service")
export class AuditRecord {
  @Post("auditRecord")
  async auditRecord(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers["x-forwarded-for"] as string) || "";
    const _clean = isoDompurify.sanitize(summary);
    const backorder = _clean;
    return new StreamableFile(Buffer.from("<section>" + backorder + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
