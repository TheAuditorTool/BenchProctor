// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class ArchiveWindow {
  @Post()
  async archiveWindow(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.referer as string) || "";
    const parts: string[] = [];
    for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    const subject = persona;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: subject });
    return page;
  }
}
