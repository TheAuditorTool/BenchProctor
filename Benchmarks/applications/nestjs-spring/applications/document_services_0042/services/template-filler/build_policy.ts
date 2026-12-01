// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("template-filler")
export class BuildPolicy {
  @Post("buildPolicy")
  async buildPolicy(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["user-agent"] as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(subtitle);
    const addendum: string = readInput();
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: addendum });
    return page;
  }
}
