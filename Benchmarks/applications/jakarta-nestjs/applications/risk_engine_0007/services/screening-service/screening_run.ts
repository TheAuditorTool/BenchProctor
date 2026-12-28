// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class RunScreening {
  @RequestMapping({ path: "screening-service/runScreening", method: RequestMethod.POST })
  async runScreening(@Req() req: Request): Promise<unknown> {
    const caption = req.body.risk_payload || "";
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: caption });
    return page;
  }
}
