// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("subscription-store")
export class RotateRecord {
  @Post("rotateRecord")
  async rotateRecord(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.payload as string) || "";
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { parts.push(token); }
    const bulletin: string = parts.join(',');
    return new StreamableFile(Buffer.from("<section>" + bulletin + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
