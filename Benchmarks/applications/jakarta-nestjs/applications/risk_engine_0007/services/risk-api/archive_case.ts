// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("risk-api")
export class ArchiveCase {
  @Post("archiveCase")
  async archiveCase(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    const _raw = headline;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(verdict) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
