// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller({ path: "artifact-store", scope: Scope.DEFAULT })
export class FetchThreshold {
  @Post("fetchThreshold")
  async fetchThreshold(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.referer as string) || "";
    const subject = String(caption).replace(/\u0000/g, "");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: subject });
    return page;
  }
}
