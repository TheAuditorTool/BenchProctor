// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller()
export class RenderDigest {
  @Post()
  async renderDigest(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const phrase = String(passage).replace(/\u0000/g, "");
    const caption = shared.sanitizeHtml(phrase);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: caption });
    return page;
  }
}
