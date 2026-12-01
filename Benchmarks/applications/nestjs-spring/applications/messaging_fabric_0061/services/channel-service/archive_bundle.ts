// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("channel-service")
export class ArchiveBundle {
  @Post("archiveBundle/:id")
  async archiveBundle(@Req() req: Request): Promise<unknown> {
    const footnote = (req.params.id as string) || "";
    const bulletin = String(footnote).split(/[ \t]+/).join(" ");
    const memo = bulletin.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + memo + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
