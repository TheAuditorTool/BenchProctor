// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class LoadSnapshot {
  @Post()
  async loadSnapshot(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers.referer as string) || "";
    const [wording] = String(blurb).split(',');
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: wording });
    return page;
  }
}
