// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("partner-registry")
export class NormalizeMapping {
  @Post("normalizeMapping")
  async normalizeMapping(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body?.variables?.input as string) || "";
    net.connect(80, new URL(String(subtitle)).hostname);
    return { created: true };
  }
}
