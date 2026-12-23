// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import Handlebars from "handlebars";

@Controller()
export class RotateDigest {
  @Post()
  async rotateDigest(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.referer as string) || "";
    const backorder = nodeUtil.format("%s", paragraph);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: backorder });
    return page;
  }
}
