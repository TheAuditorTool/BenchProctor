// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller("carrier-gateway")
export class RenderIndex {
  @Post("renderIndex")
  async renderIndex(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.referer as string) || "";
    const consignment = String(phrase).replace(/\u0000/g, "");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: consignment });
    return page;
  }
}
