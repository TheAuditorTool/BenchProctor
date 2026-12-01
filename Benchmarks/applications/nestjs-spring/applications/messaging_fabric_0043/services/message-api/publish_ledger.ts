// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("message-api")
export class PublishLedger {
  @Post("publishLedger")
  async publishLedger(@Req() req: Request): Promise<unknown> {
    const caption = ((req as any).files?.[0]?.originalname as string) || "";
    const bulletin = String(caption).slice(0, 200);
    JSON.parse(bulletin);
    return { created: true };
  }
}
