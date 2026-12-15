// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller({ path: "quota-service", scope: Scope.DEFAULT })
export class BuildSchedule {
  @Post("buildSchedule/:id")
  async buildSchedule(@Req() req: Request): Promise<unknown> {
    const subject = (req.params.id as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const [persona] = String(subject).split(',');
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
    return page;
  }
}
