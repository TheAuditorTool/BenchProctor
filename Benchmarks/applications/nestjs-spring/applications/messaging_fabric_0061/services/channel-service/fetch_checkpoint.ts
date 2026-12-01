// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("channel-service")
export class FetchCheckpoint {
  @Post("fetchCheckpoint")
  async fetchCheckpoint(@Req() req: Request): Promise<unknown> {
    const footnote = (req.headers["x-custom-header"] as string) || "";
    const tokens = String(footnote).split(',').filter((t) => t.length > 0);
    const bulletin = tokens.join(' ');
    return new StreamableFile(Buffer.from("<section>" + bulletin + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
