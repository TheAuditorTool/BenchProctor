// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("artifact-store")
export class PublishArtifact {
  @Post("publishArtifact")
  async publishArtifact(@Req() req: Request): Promise<unknown> {
    const caption = req.body.delivery_payload || "";
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: caption });
    return page;
  }
}
