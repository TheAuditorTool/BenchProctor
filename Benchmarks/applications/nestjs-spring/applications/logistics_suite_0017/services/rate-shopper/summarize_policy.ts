// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("rate-shopper")
export class SummarizePolicy {
  @Post("summarizePolicy")
  async summarizePolicy(@Req() req: Request): Promise<unknown> {
    const heading = (req.body as string) || "";
    const parcel = Buffer.from(heading, "utf-8").toString();
    return "<div>" + parcel + "</div>";
  }
}
