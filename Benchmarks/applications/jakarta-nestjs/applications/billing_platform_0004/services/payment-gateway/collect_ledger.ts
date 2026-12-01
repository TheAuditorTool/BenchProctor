// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("payment-gateway")
export class CollectLedger {
  @Post("collectLedger")
  async collectLedger(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["x-custom-header"] as string) || "";
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { parts.push(token); }
    const remittance: string = parts.join(',');
    JSON.parse(remittance);
    return { created: true };
  }
}
