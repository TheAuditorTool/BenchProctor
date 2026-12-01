// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("digest-service")
export class ResolveMessage {
  @Post("resolveMessage")
  async resolveMessage(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers["user-agent"] as string) || "";
    const transform = (v: string): string => v.trim();
    const bulletin: string = transform(caption);
    return new StreamableFile(Buffer.from("<section>" + bulletin + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
