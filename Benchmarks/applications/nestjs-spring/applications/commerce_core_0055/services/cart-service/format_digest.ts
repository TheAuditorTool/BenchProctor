// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as joi from "joi";

@Controller({ path: "cart-service", scope: Scope.DEFAULT })
export class FormatDigest {
  @Post("formatDigest")
  async formatDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const voucher = shared.renderMarkdown(transcript);
    return "<div>" + voucher + "</div>";
  }
}
