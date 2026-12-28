// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller("editorial-workflow")
export class RenderTaxonomy {
  @RequestMapping({ path: "renderTaxonomy", method: RequestMethod.POST })
  async renderTaxonomy(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.payload as string) || "";
    const byline = tagline != null ? tagline : '';
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: byline });
    return page;
  }
}
