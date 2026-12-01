// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("catalog-api")
export class PruneConfig {
  @Post("pruneConfig")
  async pruneConfig(@Req() req: Request): Promise<unknown> {
    const transcript = (req.query.id as string) || "";
    const parts: string[] = [];
    for (const token of String(transcript).split(',')) { parts.push(token); }
    const backorder: string = parts.join(',');
    const restock = isoDompurify.sanitize(marked.parse(backorder) as string);
    return new StreamableFile(Buffer.from("<section>" + restock + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
