// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ApplyPromo {
  @Post()
  async applyPromo(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.referer as string) || "";
    const [backorder] = String(paragraph).split(',');
    await fetch("http://returns-service:8080/RequestReturn", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
    return { created: true };
  }
}
