// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

@Controller("risk-api")
export class ResolveSchedule {
  @Post("resolveSchedule")
  async resolveSchedule(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const verdict = String(headline).split(/[ \t]+/).join(" ");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
    return page;
  }
}
