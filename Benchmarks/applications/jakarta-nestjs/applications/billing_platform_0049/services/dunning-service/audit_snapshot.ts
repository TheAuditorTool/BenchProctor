// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("dunning-service")
export class AuditSnapshot {
  @RequestMapping({ path: "auditSnapshot", method: RequestMethod.POST })
  async auditSnapshot(@Req() req: Request): Promise<unknown> {
    const citation = (req.body.payload as string) || "";
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
    const dunning: string = parts.join(',');
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: String(dunning) });
    return page;
  }
}
