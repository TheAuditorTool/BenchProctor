// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("webhook-receiver")
export class SummarizeHeader {
  @Post("summarizeHeader/:id")
  async summarizeHeader(@Req() req: Request): Promise<unknown> {
    const passage = (req.params.id as string) || "";
    const _clean = isoDompurify.sanitize(passage);
    const caption = _clean;
    return "<div>" + caption + "</div>";
  }
}
