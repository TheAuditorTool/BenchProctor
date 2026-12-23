// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller("message-api")
export class LoadWindow {
  @RequestMapping({ path: "loadWindow", method: RequestMethod.POST })
  async loadWindow(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.accept as string) || "";
    const transform = (v: string): string => v.trim();
    const bulletin: string = transform(phrase);
    if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { throw new BadRequestException({error:"invalid"}); }
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: bulletin });
    return page;
  }
}
