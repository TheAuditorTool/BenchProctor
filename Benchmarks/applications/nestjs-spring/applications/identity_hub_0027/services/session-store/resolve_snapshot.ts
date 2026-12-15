// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

@Controller()
export class ResolveSnapshot {
  @RequestMapping({ path: "session-store/resolveSnapshot", method: RequestMethod.POST })
  async resolveSnapshot(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["x-custom-header"] as string) || "";
    const persona = nodeUtil.format("%s", subtitle);
    const excerpt = persona.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: excerpt });
    return page;
  }
}
