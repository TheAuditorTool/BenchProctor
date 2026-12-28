// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

@Controller()
export class EnrichCaption {
  @Post()
  async enrichCaption(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers["user-agent"] as string) || "";
    const rendition = nodeUtil.format("%s", remark);
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: rendition });
    return page;
  }
}
