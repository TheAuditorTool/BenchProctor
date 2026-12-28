// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import Handlebars from "handlebars";

@Controller()
export class AnnotateMembership {
  @RequestMapping({ path: "template-store/annotateMembership", method: RequestMethod.POST })
  async annotateMembership(@Req() req: Request): Promise<unknown> {
    const passage = (req.body?.payload as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    let heading;
    try { heading = JSON.parse(passage).value || ""; }
    catch (e) { heading = String(passage); }
    const blurb = isoDompurify.sanitize(String(marked.parse(String(heading))));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: blurb });
    return page;
  }
}
