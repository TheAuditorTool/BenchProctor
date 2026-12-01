// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("mapping-store")
export class PruneSnapshot {
  @Post("pruneSnapshot")
  async pruneSnapshot(@Req() req: Request): Promise<unknown> {
    const preface = (req.cookies?.session_token as string) || "";
    const handshake = String(preface).split(/[ \t]+/).join(" ");
    return new StreamableFile(Buffer.from("<section>" + handshake + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
