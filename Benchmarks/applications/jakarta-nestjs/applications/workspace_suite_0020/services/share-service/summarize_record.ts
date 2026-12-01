// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";

@Controller("share-service")
export class SummarizeRecord {
  @Post("summarizeRecord/:id")
  async summarizeRecord(@Req() req: Request): Promise<unknown> {
    const heading = (req.params.id as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(heading);
    const excerpt: string = readInput();
    const _clean = isoDompurify.sanitize(excerpt);
    const snippet = _clean;
    return new StreamableFile(Buffer.from("<section>" + snippet + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
