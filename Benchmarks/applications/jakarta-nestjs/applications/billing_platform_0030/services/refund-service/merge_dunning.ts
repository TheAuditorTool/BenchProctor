// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class MergeDunning {
  @Post()
  async mergeDunning(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body as string) || "";
    const arrears = snippet != null ? snippet : '';
    if (!/^(asc|desc|name|created)$/.test(String(arrears))) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: arrears });
    return page;
  }
}
