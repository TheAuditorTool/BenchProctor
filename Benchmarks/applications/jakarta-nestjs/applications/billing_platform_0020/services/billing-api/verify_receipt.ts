// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class VerifyReceipt {
  @Post()
  async verifyReceipt(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body as string) || "";
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
    const remittance: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(remittance)) });
    return page;
  }
}
