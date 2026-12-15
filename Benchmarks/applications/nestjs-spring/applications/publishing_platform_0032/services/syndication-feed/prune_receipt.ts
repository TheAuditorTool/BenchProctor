// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller()
export class PruneReceipt {
  @RequestMapping({ path: "syndication-feed/pruneReceipt", method: RequestMethod.POST })
  async pruneReceipt(@Req() req: Request): Promise<unknown> {
    const subject = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const _raw = subject;
    const byline = (_raw && _raw.length > 0) ? _raw : 'default';
    const _clean = isoDompurify.sanitize(String(byline));
    const addendum = _clean;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(addendum)) });
    return page;
  }
}
