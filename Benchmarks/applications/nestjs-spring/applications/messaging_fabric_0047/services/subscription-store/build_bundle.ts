// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import Handlebars from "handlebars";

@Controller({ path: "subscription-store", scope: Scope.DEFAULT })
export class BuildBundle {
  @Post("buildBundle")
  async buildBundle(@Req() req: Request): Promise<unknown> {
    const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const bulletin = nodeUtil.format("%s", tagline);
    const subject = shared.sanitizeHtml(bulletin);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: subject });
    return page;
  }
}
