// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

@Controller()
export class PruneRedaction {
  @RequestMapping({ path: "redaction-service/pruneRedaction", method: RequestMethod.POST })
  async pruneRedaction(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-custom-header"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const parts: string[] = [];
    for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
    const dossier: string = parts.join(',');
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(dossier)) });
    return page;
  }
}
