// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

@Controller("ticket-router")
export class ArchiveEscalation {
  @Post("archiveEscalation")
  async archiveEscalation(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.authorization as string) || "";
    const grievance = summary != null ? summary : '';
    const inquiry = isoDompurify.sanitize(marked.parse(grievance) as string);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: inquiry });
    return page;
  }
}
