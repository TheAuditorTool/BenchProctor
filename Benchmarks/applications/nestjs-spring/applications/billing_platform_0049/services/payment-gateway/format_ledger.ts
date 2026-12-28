// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("payment-gateway")
export class FormatLedger {
  @Post("formatLedger")
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.accept as string) || "";
    const dunning = citation != null ? citation : '';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(dunning)) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dunning });
    return page;
  }
}
