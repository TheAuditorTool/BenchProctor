// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("partner-registry")
export class SummarizeWebhook {
  @Post("summarizeWebhook")
  async summarizeWebhook(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.body.field as string) || "";
    const [handshake] = String(excerpt).split(',');
    const wording = isoDompurify.sanitize(marked.parse(handshake) as string);
    return new StreamableFile(Buffer.from("<section>" + wording + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
