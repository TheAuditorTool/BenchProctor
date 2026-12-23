// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

@Controller("digest-service")
export class BuildManifest {
  @RequestMapping({ path: "buildManifest", method: RequestMethod.POST })
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const bulletin = nodeUtil.format("%s", summary);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: bulletin });
    return page;
  }
}
