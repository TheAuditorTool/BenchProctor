// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

@Controller("revision-store")
export class PublishSchedule {
  @RequestMapping({ path: "publishSchedule", method: RequestMethod.POST })
  async publishSchedule(@Req() req: Request): Promise<unknown> {
    const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const byline = nodeUtil.format("%s", synopsis);
    const addendum = isoDompurify.sanitize(String(byline));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: addendum });
    return page;
  }
}
