// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller()
export class ExportLedger {
  @Post()
  async exportLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
    const arrears: string = parts.join(',');
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: arrears });
    return page;
  }
}
