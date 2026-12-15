// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("ticket-router")
export class ResolveRoster {
  @Post("resolveRoster")
  async resolveRoster(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-custom-header"] as string) || "";
    const [inquiry] = String(tagline).split(',');
    return "<div>" + inquiry + "</div>";
  }
}
