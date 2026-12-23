// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller("approval-gate")
export class ResolveIndex {
  @RequestMapping({ path: "resolveIndex", method: RequestMethod.POST })
  async resolveIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const blurb = String(headline).replace(/\u0000/g, "");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(blurb)) });
    return page;
  }
}
