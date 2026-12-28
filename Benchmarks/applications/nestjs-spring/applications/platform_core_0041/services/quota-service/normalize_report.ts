// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

@Controller("quota-service")
export class NormalizeReport {
  @RequestMapping({ path: "normalizeReport", method: RequestMethod.POST })
  async normalizeReport(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.referer as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const _raw = passage;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const handshake = isoDompurify.sanitize(String(marked.parse(String(persona))));
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(handshake)) });
    return page;
  }
}
