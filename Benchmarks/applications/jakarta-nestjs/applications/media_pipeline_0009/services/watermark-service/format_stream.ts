// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

@Controller()
export class FormatStream {
  @RequestMapping({ path: "watermark-service/formatStream", method: RequestMethod.POST })
  async formatStream(@Req() req: Request): Promise<unknown> {
    const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const rendition: string = normalize(tagline);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(rendition)) });
    return page;
  }
}
