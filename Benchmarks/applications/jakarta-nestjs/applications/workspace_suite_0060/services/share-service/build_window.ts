// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class BuildWindow {
  @Post()
  async buildWindow(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
    const headline: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(headline)) { throw new BadRequestException({error:"invalid"}); }
    const caption = headline;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(caption)) });
    return page;
  }
}
