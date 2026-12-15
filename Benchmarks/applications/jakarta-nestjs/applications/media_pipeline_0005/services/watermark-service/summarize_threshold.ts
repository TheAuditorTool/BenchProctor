// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("watermark-service")
export class SummarizeThreshold {
  @Post("summarizeThreshold")
  async summarizeThreshold(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body as string) || "";
    const rendition = footnote.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(rendition)) });
    return page;
  }
}
