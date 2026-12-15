// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller("recovery-service")
export class EnrichLedger {
  @RequestMapping({ path: "enrichLedger", method: RequestMethod.POST })
  async enrichLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const citation = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    const _clean = isoDompurify.sanitize(String(persona));
    const preface = _clean;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: preface });
    return page;
  }
}
