// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("rollback-service")
export class ArchiveBundle {
  @Post("archiveBundle/:id")
  async archiveBundle(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.params.id as string) || "";
    const summary = decodeURIComponent(synopsis);
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(summary) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
