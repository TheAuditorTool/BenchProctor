// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class LoadConfig {
  @Post()
  async loadConfig(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.referer as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const _raw = phrase;
    const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
    const snippet = shared.renderMarkdown(bulletin);
    return new StreamableFile(Buffer.from("<section>" + snippet + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
