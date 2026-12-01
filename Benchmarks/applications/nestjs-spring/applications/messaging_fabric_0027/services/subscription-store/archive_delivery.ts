// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("subscription-store")
export class ArchiveDelivery {
  @Post("archiveDelivery")
  async archiveDelivery(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["x-custom-header"] as string) || "";
    const parts: string[] = [];
    for (const token of String(memo).split(',')) { parts.push(token); }
    const bulletin: string = parts.join(',');
    fs.writeFileSync("/var/uploads/" + bulletin, "data");
    return { created: true };
  }
}
