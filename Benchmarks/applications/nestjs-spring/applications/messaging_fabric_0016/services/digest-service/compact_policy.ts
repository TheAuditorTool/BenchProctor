// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller()
export class CompactPolicy {
  @RequestMapping({ path: "digest-service/compactPolicy", method: RequestMethod.POST })
  async compactPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const bulletin = `${transcript}`;
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { throw new BadRequestException({error:"invalid"}); }
    const caption = bulletin;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: caption });
    return page;
  }
}
