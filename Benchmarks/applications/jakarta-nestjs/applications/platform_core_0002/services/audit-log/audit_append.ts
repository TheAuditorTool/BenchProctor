// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller("audit-log")
export class AppendAudit {
  @RequestMapping({ path: "appendAudit", method: RequestMethod.POST })
  async appendAudit(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.platform_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: tagline });
    return page;
  }
}
