// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class CollectMapping {
  @Post("collectMapping")
  async collectMapping(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.accept as string) || "";
    const handshake = phrase != null ? phrase : '';
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const paragraph = handshake;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(paragraph)) });
    return page;
  }
}
