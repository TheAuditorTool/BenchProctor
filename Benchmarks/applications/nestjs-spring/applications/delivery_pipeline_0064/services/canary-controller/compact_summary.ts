// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller()
export class CompactSummary {
  @Post()
  async compactSummary(@Req() req: Request): Promise<unknown> {
    const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const memo = String(citation).split(/[ \t]+/).join(" ");
    http.get(memo);
    return { created: true };
  }
}
