// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller()
export class CompactCarrier {
  @Post()
  async compactCarrier(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(heading).split("\n").forEach(collect);
    const parcel: string = lines.join("\n");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
    return page;
  }
}
