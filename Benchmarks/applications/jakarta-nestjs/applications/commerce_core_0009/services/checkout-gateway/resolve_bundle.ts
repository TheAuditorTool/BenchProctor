// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("checkout-gateway")
export class ResolveBundle {
  @Post("resolveBundle")
  async resolveBundle(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-custom-header"] as string) || "";
    const [backorder] = String(paragraph).split(',');
    return new StreamableFile(Buffer.from("<section>" + backorder + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
