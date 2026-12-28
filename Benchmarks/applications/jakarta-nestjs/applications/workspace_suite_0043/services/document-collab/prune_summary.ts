// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PruneSummary {
  @Post(":id")
  async pruneSummary(@Req() req: Request): Promise<unknown> {
    const note = (req.params.id as string) || "";
    const _raw = note;
    const footnote = (_raw && _raw.length > 0) ? _raw : 'default';
    const phrase = footnote.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + phrase + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
