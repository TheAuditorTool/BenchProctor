// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller("supplier-feed")
export class AuditHeader {
  @RequestMapping({ path: "auditHeader", method: RequestMethod.POST })
  async auditHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const parts: string[] = [];
    for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    const restock = shared.sanitizeHtml(backorder);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(restock)) });
    return page;
  }
}
