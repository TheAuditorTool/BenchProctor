// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

@Controller("rules-service")
export class FetchDecision {
  @RequestMapping({ path: "fetchDecision", method: RequestMethod.POST })
  async fetchDecision(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers["x-forwarded-for"] as string) || "";
    const grievance = nodeUtil.format("%s", summary);
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: grievance });
    return page;
  }
}
