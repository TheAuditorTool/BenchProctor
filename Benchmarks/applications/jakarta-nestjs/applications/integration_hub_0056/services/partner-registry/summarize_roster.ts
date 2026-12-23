// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

@Controller()
export class SummarizeRoster {
  @RequestMapping({ path: "partner-registry/summarizeRoster", method: RequestMethod.POST })
  async summarizeRoster(@Req() req: Request): Promise<unknown> {
    const blurb = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const [handshake] = String(blurb).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: handshake });
    return page;
  }
}
