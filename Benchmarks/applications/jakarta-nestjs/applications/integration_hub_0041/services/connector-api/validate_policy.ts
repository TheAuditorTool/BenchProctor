// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller()
export class ValidatePolicy {
  @Post()
  async validatePolicy(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers.referer as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const [handshake] = String(synopsis).split(',');
    const note = isoDompurify.sanitize(String(handshake));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: note });
    return page;
  }
}
