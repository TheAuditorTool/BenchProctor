// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("order-history")
export class FormatFulfillment {
  @Post("formatFulfillment")
  async formatFulfillment(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-forwarded-for"] as string) || "";
    const backorder = String(paragraph).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(backorder))) { throw new BadRequestException({error:"invalid"}); }
    const voucher = backorder;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: voucher });
    return page;
  }
}
