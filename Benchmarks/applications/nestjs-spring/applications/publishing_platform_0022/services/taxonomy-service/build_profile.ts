// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class BuildProfile {
  @RequestMapping({ path: "taxonomy-service/buildProfile", method: RequestMethod.POST })
  async buildProfile(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers["x-custom-header"] as string) || "";
    const addendum = String(notice).replace(/\u0000/g, "");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(addendum)) });
    return page;
  }
}
