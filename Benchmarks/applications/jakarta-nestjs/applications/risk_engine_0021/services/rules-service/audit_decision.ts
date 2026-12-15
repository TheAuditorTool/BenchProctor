// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class AuditDecision {
  @Post()
  async auditDecision(@Req() req: Request): Promise<unknown> {
    const quotation = (req.body.payload as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const [grievance] = String(quotation).split(',');
    return "<div>" + grievance + "</div>";
  }
}
