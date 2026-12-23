// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class LoadThreshold {
  @RequestMapping({ path: "screening-service/loadThreshold", method: RequestMethod.POST })
  async loadThreshold(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.accept as string) || "";
    const verdict = String(passage).split(/[ \t]+/).join(" ");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
    return page;
  }
}
