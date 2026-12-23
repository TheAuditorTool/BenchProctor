// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class AuditIndex {
  @Post()
  async auditIndex(@Req() req: Request): Promise<unknown> {
    const caption = (req.body.payload as string) || "";
    const [headline] = String(caption).split(',');
    const notice = headline.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(notice)) });
    return page;
  }
}
