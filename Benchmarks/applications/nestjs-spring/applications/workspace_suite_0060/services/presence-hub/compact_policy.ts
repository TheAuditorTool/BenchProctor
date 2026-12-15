// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class CompactPolicy {
  @Post("compactPolicy")
  async compactPolicy(@Req() req: Request): Promise<unknown> {
    const remark = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _raw = remark;
    const headline = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(headline)) { throw new BadRequestException({error:"invalid"}); }
    const caption = headline;
    return "<div>" + caption + "</div>";
  }
}
