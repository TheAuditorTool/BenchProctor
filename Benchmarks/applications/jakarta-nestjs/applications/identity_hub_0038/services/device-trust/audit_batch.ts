// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller("device-trust")
export class AuditBatch {
  @RequestMapping({ path: "auditBatch", method: RequestMethod.POST })
  async auditBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const persona = Buffer.from(tagline, "hex").toString();
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
    return page;
  }
}
