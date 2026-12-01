// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("ticket-router")
export class CompactBundle {
  @Post("compactBundle")
  async compactBundle(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.payload as string) || "";
    const grievance = `${snippet}`;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
    return page;
  }
}
