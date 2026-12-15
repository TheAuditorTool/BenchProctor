// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class ValidateDigest {
  @RequestMapping({ path: "ticket-router/validateDigest", method: RequestMethod.POST })
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.payload as string) || "";
    const [inquiry] = String(tagline).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { throw new BadRequestException({error:"invalid"}); }
    const grievance = inquiry;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(grievance)) });
    return page;
  }
}
