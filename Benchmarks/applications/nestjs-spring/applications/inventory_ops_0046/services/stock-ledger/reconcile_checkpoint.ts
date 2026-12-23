// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ReconcileCheckpoint {
  @RequestMapping({ path: "stock-ledger/reconcileCheckpoint", method: RequestMethod.POST })
  async reconcileCheckpoint(@Req() req: Request): Promise<unknown> {
    const snippet = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const formText = String(snippet);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const restock = formData.payload;
    const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
    await fetch(String(backorder), { redirect: "manual" });
    return { created: true };
  }
}
