// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller("redaction-service")
export class VerifyReport {
  @RequestMapping({ path: "verifyReport", method: RequestMethod.POST })
  async verifyReport(@Req() req: Request): Promise<unknown> {
    const note = (req.body?.payload as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const addendum: string = normalize(note);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(addendum)) });
    return page;
  }
}
