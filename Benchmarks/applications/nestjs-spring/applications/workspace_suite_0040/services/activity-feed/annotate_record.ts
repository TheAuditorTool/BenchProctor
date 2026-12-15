// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller("activity-feed")
export class AnnotateRecord {
  @RequestMapping({ path: "annotateRecord/:id", method: RequestMethod.POST })
  async annotateRecord(@Req() req: Request): Promise<unknown> {
    const snippet = (req.params.id as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const note = String(snippet).replace(/\u0000/g, "");
    const _clean = shared.sanitizeHtml(note);
    const citation = _clean;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: citation });
    return page;
  }
}
