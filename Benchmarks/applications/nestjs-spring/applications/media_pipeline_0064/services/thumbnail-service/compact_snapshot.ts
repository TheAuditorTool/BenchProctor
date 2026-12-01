// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as net from "net";

@Controller("thumbnail-service")
export class CompactSnapshot {
  @Post("compactSnapshot")
  async compactSnapshot(@Req() req: Request): Promise<unknown> {
    const caption = (await shared.mq.receive("app-events"));
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const montage = tokens.join(' ');
    net.connect(80, new URL(String(montage)).hostname);
    return { created: true };
  }
}
