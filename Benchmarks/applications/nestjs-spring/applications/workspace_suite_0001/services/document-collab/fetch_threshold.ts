// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class FetchThreshold {
  @Post()
  async fetchThreshold(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["x-custom-header"] as string) || "";
    const heading = passage != null ? passage : '';
    const blurb = heading.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(blurb)) });
    return page;
  }
}
