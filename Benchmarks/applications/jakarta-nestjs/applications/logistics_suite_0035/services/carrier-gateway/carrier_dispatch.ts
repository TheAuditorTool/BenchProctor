// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("carrier-gateway")
export class DispatchCarrier {
  @Post("dispatchCarrier")
  async dispatchCarrier(@Req() req: Request): Promise<unknown> {
    const summary = req.body.shipping_payload || "";
    return new StreamableFile(Buffer.from("<section>" + summary + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
