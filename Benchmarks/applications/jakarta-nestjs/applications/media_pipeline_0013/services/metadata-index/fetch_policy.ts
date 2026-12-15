// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

@Controller()
export class FetchPolicy {
  @RequestMapping({ path: "metadata-index/fetchPolicy/:id", method: RequestMethod.POST })
  async fetchPolicy(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.params.id as string) || "";
    const montage = nodeUtil.format("%s", synopsis);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: String(montage) });
    return page;
  }
}
