// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("cart-service")
export class PublishReceipt {
  @Post("publishReceipt")
  async publishReceipt(@Req() req: Request): Promise<unknown> {
    const remark = (req.body.payload as string) || "";
    const voucher = String(remark).split(/[ \t]+/).join(" ");
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(voucher) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
