// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

@Controller()
export class LoadLedger {
  @Post()
  async loadLedger(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-custom-header"] as string) || "";
    const transcript = nodeUtil.format("%s", heading);
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: transcript });
    return page;
  }
}
