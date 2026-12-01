// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("subscription-store")
export class EnrichDigest {
  @Post("enrichDigest")
  async enrichDigest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.referer as string) || "";
    const bulletin = `${subtitle}`;
    JSON.parse(bulletin);
    return { created: true };
  }
}
