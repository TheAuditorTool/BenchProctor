// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller("cdn-purge")
export class PublishAsset {
  @RequestMapping({ path: "publishAsset", method: RequestMethod.POST })
  async publishAsset(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.referer as string) || "";
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(passage)) { throw new BadRequestException({error:"invalid"}); }
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: passage });
    return page;
  }
}
