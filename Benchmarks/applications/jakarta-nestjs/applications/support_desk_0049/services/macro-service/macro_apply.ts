// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("macro-service")
export class ApplyMacro {
  @RequestMapping({ path: "applyMacro", method: RequestMethod.POST })
  async applyMacro(@Req() req: Request): Promise<unknown> {
    const subtitle = req.body.support_payload || "";
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: subtitle });
    return page;
  }
}
