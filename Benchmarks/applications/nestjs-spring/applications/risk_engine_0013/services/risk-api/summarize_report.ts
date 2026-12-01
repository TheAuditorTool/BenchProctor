// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("risk-api")
export class SummarizeReport {
  @Post("summarizeReport")
  async summarizeReport(@Req() req: Request): Promise<unknown> {
    const headline = (req.query.id as string) || "";
    const verdict = Buffer.from(headline, "hex").toString();
    const _clean = isoDompurify.sanitize(verdict);
    const grievance = _clean;
    return "<div>" + grievance + "</div>";
  }
}
