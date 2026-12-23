// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class FormatProfile {
  @RequestMapping({ path: "changelog-builder/formatProfile", method: RequestMethod.POST })
  async formatProfile(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body as string) || "";
    const tagline = String(paragraph).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(tagline))) { throw new BadRequestException({error:"invalid"}); }
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(tagline)) });
    return page;
  }
}
