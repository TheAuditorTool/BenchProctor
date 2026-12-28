// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller("archive-store")
export class StoreArchive {
  @Post("storeArchive")
  async storeArchive(@Req() req: Request): Promise<unknown> {
    const excerpt = req.body.documents_payload || "";
    const dossier = isoDompurify.sanitize(String(excerpt));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dossier });
    return page;
  }
}
