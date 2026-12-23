// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PullSupplierFeed {
  @Post(":id")
  async pullSupplierFeed(@Req() req: Request): Promise<unknown> {
    const snippet = (req.params.id as string) || "";
    const backorder = `${snippet}`;
    await fetch("http://reorder-service:8080/PlanReorder", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
    return { created: true };
  }
}
