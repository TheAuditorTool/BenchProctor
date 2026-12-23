// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller()
export class EnrichThreshold {
  @RequestMapping({ path: "rules-service/enrichThreshold", method: RequestMethod.POST })
  async enrichThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const grievance = subtitle != null ? subtitle : '';
    const verdict = isoDompurify.sanitize(String(grievance));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: verdict });
    return page;
  }
}
