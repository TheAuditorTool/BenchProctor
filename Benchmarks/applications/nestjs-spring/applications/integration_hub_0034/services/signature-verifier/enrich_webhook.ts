// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("signature-verifier")
export class EnrichWebhook {
  @Post("enrichWebhook")
  async enrichWebhook(@Req() req: Request): Promise<unknown> {
    const heading = (req.body?.variables?.input as string) || "";
    const [handshake] = String(heading).split(',');
    JSON.parse(handshake);
    return { created: true };
  }
}
