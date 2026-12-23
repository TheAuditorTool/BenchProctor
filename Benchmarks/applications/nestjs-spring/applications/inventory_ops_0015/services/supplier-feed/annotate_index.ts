// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class AnnotateIndex {
  @Post()
  async annotateIndex(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-forwarded-for"] as string) || "";
    const backorder = `${snippet}`;
    const restock = backorder.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: restock });
    return page;
  }
}
