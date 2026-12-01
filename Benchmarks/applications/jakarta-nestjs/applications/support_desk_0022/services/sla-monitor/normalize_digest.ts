// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("sla-monitor")
export class NormalizeDigest {
  @Post("normalizeDigest")
  async normalizeDigest(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers.host as string) || "";
    JSON.parse(snippet);
    return { created: true };
  }
}
