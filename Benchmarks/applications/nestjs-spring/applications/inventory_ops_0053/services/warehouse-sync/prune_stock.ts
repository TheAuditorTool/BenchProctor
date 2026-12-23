// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

@Controller()
export class PruneStock {
  @Post()
  async pruneStock(@Req() req: Request): Promise<unknown> {
    const preface = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const parts: string[] = [];
    for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
    const backorder: string = parts.join(',');
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: backorder });
    return page;
  }
}
