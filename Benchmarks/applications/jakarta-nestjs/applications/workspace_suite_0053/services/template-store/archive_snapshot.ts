// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller("template-store")
export class ArchiveSnapshot {
  @Post("archiveSnapshot")
  async archiveSnapshot(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-custom-header"] as string) || "";
    const memo = nodeUtil.format("%s", tagline);
    return new StreamableFile(Buffer.from("<section>" + memo + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
