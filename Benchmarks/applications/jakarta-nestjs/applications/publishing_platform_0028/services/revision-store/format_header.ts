// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class FormatHeader {
  @RequestMapping({ path: "revision-store/formatHeader", method: RequestMethod.POST })
  async formatHeader(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["user-agent"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const byline: string = normalize(phrase);
    const addendum = byline.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: addendum });
    return page;
  }
}
