// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

@Controller("deploy-service")
export class AnnotateProfile {
  @RequestMapping({ path: "annotateProfile", method: RequestMethod.POST })
  async annotateProfile(@Req() req: Request): Promise<unknown> {
    const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const [citation] = String(synopsis).split(',');
    const preface = shared.renderMarkdown(citation);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(preface)) });
    return page;
  }
}
