// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("support-api")
export class MergeRoster {
  @Post("mergeRoster")
  async mergeRoster(@Req() req: Request): Promise<unknown> {
    const blurb = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(blurb);
    JSON.parse(inquiry);
    return { created: true };
  }
}
