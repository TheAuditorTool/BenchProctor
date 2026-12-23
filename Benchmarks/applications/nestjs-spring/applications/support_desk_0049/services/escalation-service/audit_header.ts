// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class AuditHeader {
  @Post()
  async auditHeader(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers["user-agent"] as string) || "";
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(passage);
    if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { throw new BadRequestException({error:"invalid"}); }
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: inquiry });
    return page;
  }
}
