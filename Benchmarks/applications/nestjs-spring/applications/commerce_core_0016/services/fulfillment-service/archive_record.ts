// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("fulfillment-service")
export class ArchiveRecord {
  @Post("archiveRecord")
  async archiveRecord(@Req() req: Request): Promise<unknown> {
    const heading = (req.body?.variables?.input as string) || "";
    const pending: string[] = String(heading).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const voucher: string = collected.join(',');
    JSON.parse(voucher);
    return { created: true };
  }
}
