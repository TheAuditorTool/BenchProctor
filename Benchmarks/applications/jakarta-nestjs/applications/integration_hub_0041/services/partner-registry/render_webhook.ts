// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("partner-registry")
export class RenderWebhook {
  @Post("renderWebhook")
  async renderWebhook(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["x-forwarded-for"] as string) || "";
    const handshake = String(synopsis).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const note = handshake;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(note)) });
    return page;
  }
}
