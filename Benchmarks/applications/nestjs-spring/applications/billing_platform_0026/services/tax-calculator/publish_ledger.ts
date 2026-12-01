// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("tax-calculator")
export class PublishLedger {
  @Post("publishLedger/:id")
  async publishLedger(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.params.id as string) || "";
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(subtitle);
    JSON.parse(remittance);
    return { created: true };
  }
}
