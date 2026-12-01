// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("promo-service")
export class ExportOrder {
  @Post("exportOrder")
  async exportOrder(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body?.multipart_field as string) || "";
    const pending: string[] = String(transcript).split(',');
    const collected: string[] = [];
    while (pending.length) { collected.push(pending.shift() ?? ""); }
    const backorder: string = collected.join(',');
    http.get(backorder);
    return { created: true };
  }
}
