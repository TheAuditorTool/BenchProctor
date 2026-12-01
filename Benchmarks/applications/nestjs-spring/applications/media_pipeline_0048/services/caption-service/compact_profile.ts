// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

@Controller("caption-service")
export class CompactProfile {
  @Post("compactProfile")
  async compactProfile(@Req() req: Request): Promise<unknown> {
    const subject = (req.headers.authorization as string) || "";
    const rendition = Buffer.from(subject, "hex").toString();
    const montage = isoDompurify.sanitize(marked.parse(rendition) as string);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: montage });
    return page;
  }
}
