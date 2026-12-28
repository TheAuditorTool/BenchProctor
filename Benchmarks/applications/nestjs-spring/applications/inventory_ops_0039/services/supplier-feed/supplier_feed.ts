// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("supplier-feed")
export class PullSupplierFeed {
  @Post("pullSupplierFeed")
  async pullSupplierFeed(@Req() req: Request): Promise<unknown> {
    const snippet = (req.query.id as string) || "";
    const backorder = snippet != null ? snippet : '';
    await fetch("http://reorder-service:8080/PlanReorder", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
    return { created: true };
  }
}
