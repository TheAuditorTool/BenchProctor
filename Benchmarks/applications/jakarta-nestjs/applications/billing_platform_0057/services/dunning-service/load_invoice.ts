// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("dunning-service")
export class LoadInvoice {
  @Post("loadInvoice")
  async loadInvoice(@Req() req: Request): Promise<unknown> {
    const caption = (req.cookies?.session_token as string) || "";
    const remittance = String(caption).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const dunning = remittance;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dunning });
    return page;
  }
}
