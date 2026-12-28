// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class ResolveManifest {
  @Post()
  async resolveManifest(@Req() req: Request): Promise<unknown> {
    const passage = (req.body as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(passage).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: persona });
    return page;
  }
}
