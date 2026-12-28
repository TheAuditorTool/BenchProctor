// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller()
export class AuditSyndication {
  @RequestMapping({ path: "article-api/auditSyndication", method: RequestMethod.POST })
  async auditSyndication(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const _raw = synopsis;
    const byline = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(byline)) });
    return page;
  }
}
