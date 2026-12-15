// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller()
export class EnrichThreshold {
  @Post()
  async enrichThreshold(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.referer as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const restock: string = normalize(summary);
    const backorder = shared.renderMarkdown(restock);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
    return page;
  }
}
