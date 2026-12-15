// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "revision-store", scope: Scope.DEFAULT })
export class SaveRevision {
  @Post("saveRevision")
  async saveRevision(@Req() req: Request): Promise<unknown> {
    const footnote = req.body.publishing_payload || "";
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(footnote)) });
    return page;
  }
}
