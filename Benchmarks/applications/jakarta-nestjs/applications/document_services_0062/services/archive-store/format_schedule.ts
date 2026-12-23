// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "archive-store", scope: Scope.DEFAULT })
export class FormatSchedule {
  @Post("formatSchedule")
  async formatSchedule(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers.referer as string) || "";
    const dossier = String(excerpt).replace(/\u0000/g, "");
    return new StreamableFile(Buffer.from("<section>" + dossier + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
