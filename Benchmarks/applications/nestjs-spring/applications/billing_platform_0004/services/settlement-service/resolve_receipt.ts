// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("settlement-service")
export class ResolveReceipt {
  @Post("resolveReceipt")
  async resolveReceipt(@Req() req: Request): Promise<unknown> {
    const citation = (req.body.payload as string) || "";
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(citation);
    JSON.parse(remittance);
    return { created: true };
  }
}
