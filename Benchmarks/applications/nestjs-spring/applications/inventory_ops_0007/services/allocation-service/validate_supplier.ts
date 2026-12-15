// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("allocation-service")
export class ValidateSupplier {
  @Post("validateSupplier")
  async validateSupplier(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers["x-forwarded-for"] as string) || "";
    const backorder = String(notice).split(/[ \t]+/).join(" ");
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: backorder });
    return page;
  }
}
