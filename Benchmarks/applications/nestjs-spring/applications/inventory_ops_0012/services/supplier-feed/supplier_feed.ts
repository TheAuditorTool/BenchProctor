// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PullSupplierFeed {
  @Post(":id")
  async pullSupplierFeed(@Req() req: Request): Promise<unknown> {
    const phrase = (req.params.id as string) || "";
    const received = { value: String(phrase), receivedAt: Date.now() };
    const { value: backorder } = received;
    await fetch("http://catalog-api:8080/LookupSku", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
    return { created: true };
  }
}
