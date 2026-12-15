// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "warehouse-sync", scope: Scope.DEFAULT })
export class SyncWarehouse {
  @Post("syncWarehouse")
  async syncWarehouse(@Req() req: Request): Promise<unknown> {
    const blurb = process.env.INVENTORY_INPUT_0047 || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(blurb).split("\n").forEach(collect);
    const restock: string = lines.join("\n");
    await fetch("http://reservation-service:8080/HoldReservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
    return { created: true };
  }
}
