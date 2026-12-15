// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class CollectThreshold {
  @Post()
  async collectThreshold(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.referer as string) || "";
    const voucher = decodeURIComponent(transcript);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(voucher)) });
    return page;
  }
}
