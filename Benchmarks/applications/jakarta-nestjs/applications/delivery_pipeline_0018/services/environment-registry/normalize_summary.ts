// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class NormalizeSummary {
  @RequestMapping({ path: "environment-registry/normalizeSummary", method: RequestMethod.POST })
  async normalizeSummary(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-custom-header"] as string) || "";
    const _raw = headline;
    const tagline = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(tagline)) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: tagline });
    return page;
  }
}
