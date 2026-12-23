// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller()
export class ReconcileDocument {
  @RequestMapping({ path: "member-directory/reconcileDocument", method: RequestMethod.POST })
  async reconcileDocument(@Req() req: Request): Promise<unknown> {
    const note = (req.body?.payload as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    let summary;
    try { summary = JSON.parse(note).value || ""; }
    catch (e) { summary = String(note); }
    const heading = shared.renderMarkdown(summary);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: heading });
    return page;
  }
}
