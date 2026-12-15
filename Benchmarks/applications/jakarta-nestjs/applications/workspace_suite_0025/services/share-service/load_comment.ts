// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

@Controller("share-service")
export class LoadComment {
  @RequestMapping({ path: "loadComment", method: RequestMethod.POST })
  async loadComment(@Req() req: Request): Promise<unknown> {
    const excerpt = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const summary = Buffer.from(excerpt, "base64").toString();
    const quotation = summary.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: quotation });
    return page;
  }
}
