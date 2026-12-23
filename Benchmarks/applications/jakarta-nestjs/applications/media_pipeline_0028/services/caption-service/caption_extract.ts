// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "caption-service", scope: Scope.DEFAULT })
export class ExtractCaption {
  @Post("extractCaption")
  async extractCaption(@Req() req: Request): Promise<unknown> {
    const heading = req.body.media_payload || "";
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(heading)) });
    return page;
  }
}
