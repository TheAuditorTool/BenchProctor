// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class VerifyMembership {
  @Post("verifyMembership")
  async verifyMembership(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const heading = String(headline).split(/[ \t]+/).join(" ");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: heading });
    return page;
  }
}
