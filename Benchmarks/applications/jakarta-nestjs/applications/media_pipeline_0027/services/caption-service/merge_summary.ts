// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller()
export class MergeSummary {
  @Post()
  async mergeSummary(@Req() req: Request): Promise<unknown> {
    const subject = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const montage = nodeUtil.format("%s", subject);
    const rendition = isoDompurify.sanitize(String(montage));
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(rendition)) });
    return page;
  }
}
