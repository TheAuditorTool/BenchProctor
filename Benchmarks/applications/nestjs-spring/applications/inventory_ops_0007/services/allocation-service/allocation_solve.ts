// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("allocation-service")
export class SolveAllocation {
  @Post("solveAllocation")
  async solveAllocation(@Req() req: Request): Promise<unknown> {
    const notice = (req.body?.field as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const backorder: string = normalize(notice);
    await fetch("http://catalog-api:8080/LookupSku", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
    return { created: true };
  }
}
