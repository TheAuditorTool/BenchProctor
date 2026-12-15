// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller("activity-feed")
export class FormatSchedule {
  @RequestMapping({ path: "formatSchedule", method: RequestMethod.POST })
  async formatSchedule(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.payload as string) || "";
    const note = snippet != null ? snippet : '';
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: note });
    return page;
  }
}
