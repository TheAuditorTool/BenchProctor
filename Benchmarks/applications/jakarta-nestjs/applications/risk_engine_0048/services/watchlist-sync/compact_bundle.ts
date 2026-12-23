// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller("watchlist-sync")
export class CompactBundle {
  @Post("compactBundle")
  async compactBundle(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const [verdict] = String(memo).split(',');
    const grievance = shared.sanitizeHtml(verdict);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(grievance)) });
    return page;
  }
}
