// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("recovery-service")
export class RenderCheckpoint {
  @RequestMapping({ path: "renderCheckpoint", method: RequestMethod.POST })
  async renderCheckpoint(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["x-forwarded-for"] as string) || "";
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
    return page;
  }
}
