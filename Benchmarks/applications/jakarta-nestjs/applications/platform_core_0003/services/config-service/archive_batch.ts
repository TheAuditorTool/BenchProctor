// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller("config-service")
export class ArchiveBatch {
  @Post("archiveBatch")
  async archiveBatch(@Req() req: Request): Promise<unknown> {
    const excerpt = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const persona = String(excerpt).replace(/\u0000/g, "");
    const _clean = isoDompurify.sanitize(persona);
    const handshake = _clean;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
    return page;
  }
}
