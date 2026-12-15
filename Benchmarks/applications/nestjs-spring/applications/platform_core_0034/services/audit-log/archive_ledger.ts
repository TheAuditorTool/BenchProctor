// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

@Controller("audit-log")
export class ArchiveLedger {
  @RequestMapping({ path: "archiveLedger/:id", method: RequestMethod.POST })
  async archiveLedger(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.params.id as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(subtitle);
    const persona = isoDompurify.sanitize(String(marked.parse(String(handshake))));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
    return page;
  }
}
