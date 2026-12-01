// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

@Controller("index-builder")
export class FormatReport {
  @Post("formatReport")
  async formatReport(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const addendum = subtitle != null ? subtitle : '';
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: addendum });
    return page;
  }
}
