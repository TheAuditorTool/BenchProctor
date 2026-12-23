// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("caption-service")
export class CompactConfig {
  @RequestMapping({ path: "compactConfig", method: RequestMethod.POST })
  async compactConfig(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.referer as string) || "";
    const _raw = phrase;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: montage });
    return page;
  }
}
