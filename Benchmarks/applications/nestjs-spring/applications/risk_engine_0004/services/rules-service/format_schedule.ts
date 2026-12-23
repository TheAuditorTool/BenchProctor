// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller()
export class FormatSchedule {
  @RequestMapping({ path: "rules-service/formatSchedule", method: RequestMethod.POST })
  async formatSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(subtitle)) });
    return page;
  }
}
