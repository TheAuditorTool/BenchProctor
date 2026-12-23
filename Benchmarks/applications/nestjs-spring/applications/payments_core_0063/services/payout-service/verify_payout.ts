// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Handlebars from "handlebars";

@Controller()
export class VerifyPayout {
  @Post()
  async verifyPayout(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["user-agent"] as string) || "";
    const [ledger] = String(transcript).split(',');
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: ledger });
    return page;
  }
}
