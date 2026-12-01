// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("bounce-handler")
export class ExportReceipt {
  @Post("exportReceipt")
  async exportReceipt(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers.referer as string) || "";
    const bulletin = footnote != null ? footnote : '';
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: bulletin });
    return page;
  }
}
