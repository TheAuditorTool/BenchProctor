// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("digest-service")
export class RollDigest {
  @Post("rollDigest")
  async rollDigest(@Req() req: Request): Promise<unknown> {
    const tagline = req.body.messaging_payload || "";
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: tagline });
    return page;
  }
}
