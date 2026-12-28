// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class ValidateSchedule {
  @RequestMapping({ path: "token-service/validateSchedule", method: RequestMethod.POST })
  async validateSchedule(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const persona: string = transform(tagline);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
    return page;
  }
}
