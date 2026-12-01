// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("connector-api")
export class NormalizeMapping {
  @Post("normalizeMapping")
  async normalizeMapping(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-forwarded-for"] as string) || "";
    const handshake = String(subtitle).split(/[ \t]+/).join(" ");
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: handshake });
    return page;
  }
}
