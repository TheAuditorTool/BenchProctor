// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

@Controller("config-service")
export class PruneManifest {
  @Post("pruneManifest")
  async pruneManifest(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const transform = (v: string): string => v.trim();
    const persona: string = transform(passage);
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: persona });
    return page;
  }
}
