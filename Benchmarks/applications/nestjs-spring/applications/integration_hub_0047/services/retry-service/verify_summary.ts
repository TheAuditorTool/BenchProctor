// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("retry-service")
export class VerifySummary {
  @Post("verifySummary")
  async verifySummary(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.payload as string) || "";
    const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
    const handshake = tokens.join(' ');
    JSON.parse(handshake);
    return { created: true };
  }
}
