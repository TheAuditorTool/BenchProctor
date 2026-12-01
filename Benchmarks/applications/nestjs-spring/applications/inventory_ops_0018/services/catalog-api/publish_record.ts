// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller("catalog-api")
export class PublishRecord {
  @Post("publishRecord/:id")
  async publishRecord(@Req() req: Request): Promise<unknown> {
    const transcript = (req.params.id as string) || "";
    const backorder = nodeUtil.format("%s", transcript);
    return new StreamableFile(Buffer.from("<section>" + backorder + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
