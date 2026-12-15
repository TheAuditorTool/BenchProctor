// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("catalog-api")
export class LookupSku {
  @Post("lookupSku")
  async lookupSku(@Req() req: Request): Promise<unknown> {
    const summary = req.body.inventory_payload || "";
    return new StreamableFile(Buffer.from("<section>" + summary + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
