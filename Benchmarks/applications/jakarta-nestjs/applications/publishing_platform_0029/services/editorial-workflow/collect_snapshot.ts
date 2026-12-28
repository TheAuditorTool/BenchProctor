// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("editorial-workflow")
export class CollectSnapshot {
  @RequestMapping({ path: "collectSnapshot", method: RequestMethod.POST })
  async collectSnapshot(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.referer as string) || "";
    const byline = String(tagline).replace(/\u0000/g, "");
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(byline)) });
    return page;
  }
}
