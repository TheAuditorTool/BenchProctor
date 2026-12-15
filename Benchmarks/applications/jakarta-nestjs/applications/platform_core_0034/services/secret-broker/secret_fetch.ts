// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class FetchSecret {
  @RequestMapping({ path: "secret-broker/fetchSecret", method: RequestMethod.POST })
  async fetchSecret(@Req() req: Request): Promise<unknown> {
    const headline = req.body.platform_payload || "";
    if (!/^(asc|desc|name|created)$/.test(String(headline))) { throw new BadRequestException({error:"invalid"}); }
    const persona = headline;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(persona)) });
    return page;
  }
}
