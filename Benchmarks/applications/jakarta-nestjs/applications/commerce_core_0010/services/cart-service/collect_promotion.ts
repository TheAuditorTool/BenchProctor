// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller("cart-service")
export class CollectPromotion {
  @Post("collectPromotion")
  async collectPromotion(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body as string) || "";
    const voucher = Buffer.from(transcript, "utf-8").toString();
    const _clean = isoDompurify.sanitize(voucher);
    const backorder = _clean;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
    return page;
  }
}
