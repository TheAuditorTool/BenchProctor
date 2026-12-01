// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("transform-service")
export class FetchWebhook {
  @Post("fetchWebhook")
  async fetchWebhook(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.query.id as string) || "";
    const handshake = decodeURIComponent(excerpt);
    const wording = isoDompurify.sanitize(marked.parse(handshake) as string);
    return new StreamableFile(Buffer.from("<section>" + wording + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
