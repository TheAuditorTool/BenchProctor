// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller("taxonomy-service")
export class ReconcileRoster {
  @Post("reconcileRoster")
  async reconcileRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const byline = Buffer.from(subject, "hex").toString();
    const addendum = shared.sanitizeHtml(byline);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: addendum });
    return page;
  }
}
