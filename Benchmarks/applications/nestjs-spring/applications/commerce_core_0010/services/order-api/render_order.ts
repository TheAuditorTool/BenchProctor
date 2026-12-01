// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller("order-api")
export class RenderOrder {
  @Post("renderOrder/:id")
  async renderOrder(@Req() req: Request): Promise<unknown> {
    const transcript = (req.params.id as string) || "";
    const voucher = nodeUtil.format("%s", transcript);
    const backorder = voucher.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + backorder + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
