// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class CompactPolicy {
  @RequestMapping({ path: "escalation-service/compactPolicy", method: RequestMethod.POST })
  async compactPolicy(@Req() req: Request): Promise<unknown> {
    const note = (req.body.payload as string) || "";
    const tokens = String(note).split(',').filter((t) => t.length > 0);
    const grievance = tokens.join(' ');
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: grievance });
    return page;
  }
}
