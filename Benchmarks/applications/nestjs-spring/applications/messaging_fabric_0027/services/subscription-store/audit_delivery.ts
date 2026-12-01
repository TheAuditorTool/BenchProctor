// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

@Controller("subscription-store")
export class AuditDelivery {
  @Post("auditDelivery")
  async auditDelivery(@Req() req: Request): Promise<unknown> {
    const memo = (req.cookies?.session_token as string) || "";
    const bulletin = String(memo).split(/[ \t]+/).join(" ");
    const passage = isoDompurify.sanitize(marked.parse(bulletin) as string);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: passage });
    return page;
  }
}
