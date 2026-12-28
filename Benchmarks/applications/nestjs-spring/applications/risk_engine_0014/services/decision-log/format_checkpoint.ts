// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class FormatCheckpoint {
  @Post()
  async formatCheckpoint(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.referer as string) || "";
    const [grievance] = String(summary).split(',');
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: grievance });
    return page;
  }
}
