// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class CollectProfile {
  @Post()
  async collectProfile(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
    const synopsis: string = parts.join(',');
    const snippet = synopsis.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + snippet + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
