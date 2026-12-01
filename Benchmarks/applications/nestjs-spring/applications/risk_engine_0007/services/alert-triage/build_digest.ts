// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("alert-triage")
export class BuildDigest {
  @Post("buildDigest")
  async buildDigest(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["x-custom-header"] as string) || "";
    const verdict = String(headline).split(/[ \t]+/).join(" ");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
    return page;
  }
}
