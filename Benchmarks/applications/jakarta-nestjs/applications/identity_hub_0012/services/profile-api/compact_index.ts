// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class CompactIndex {
  @RequestMapping({ path: "profile-api/compactIndex", method: RequestMethod.POST })
  async compactIndex(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["user-agent"] as string) || "";
    const parts: string[] = [];
    for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: persona });
    return page;
  }
}
