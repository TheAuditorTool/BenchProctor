// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller({ path: "checkout-gateway", scope: Scope.DEFAULT })
export class NormalizeCart {
  @Post("normalizeCart")
  async normalizeCart(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const voucher = nodeUtil.format("%s", snippet);
    const backorder = isoDompurify.sanitize(String(voucher));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
    return page;
  }
}
