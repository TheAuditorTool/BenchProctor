// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SyncWarehouse {
  @Post()
  async syncWarehouse(@Req() req: Request): Promise<unknown> {
    const preface = (req.query.id as string) || "";
    const backorder = String(preface).replace(/\u0000/g, "");
    await fetch("http://supplier-feed:8080/PullSupplierFeed", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
    return { created: true };
  }
}
