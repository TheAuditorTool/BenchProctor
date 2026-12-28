// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller("cdn-purge")
export class PruneLedger {
  @Post("pruneLedger")
  async pruneLedger(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["x-custom-header"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const rendition = String(passage).split(/[ \t]+/).join(" ");
    const montage = shared.renderMarkdown(rendition);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: montage });
    return page;
  }
}
