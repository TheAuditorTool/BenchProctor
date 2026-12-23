// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class FetchWebhook {
  @Post("fetchWebhook")
  async fetchWebhook(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["x-forwarded-for"] as string) || "";
    const handshake = `${synopsis}`;
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
    return page;
  }
}
