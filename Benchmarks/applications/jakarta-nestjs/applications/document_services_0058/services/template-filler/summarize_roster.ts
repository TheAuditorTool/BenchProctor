// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("template-filler")
export class SummarizeRoster {
  @Post("summarizeRoster")
  async summarizeRoster(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.referer as string) || "";
    JSON.parse(heading);
    return { created: true };
  }
}
