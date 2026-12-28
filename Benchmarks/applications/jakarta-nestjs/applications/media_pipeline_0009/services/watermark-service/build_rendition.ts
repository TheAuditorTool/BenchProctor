// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class BuildRendition {
  @RequestMapping({ path: "watermark-service/buildRendition", method: RequestMethod.POST })
  async buildRendition(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.accept as string) || "";
    const [rendition] = String(tagline).split(',');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(rendition)) { throw new BadRequestException({error:"invalid"}); }
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(rendition)) });
    return page;
  }
}
