// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller("message-api")
export class NormalizeWindow {
  @RequestMapping({ path: "normalizeWindow", method: RequestMethod.POST })
  async normalizeWindow(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
    const bulletin: string = parts.join(',');
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: bulletin });
    return page;
  }
}
