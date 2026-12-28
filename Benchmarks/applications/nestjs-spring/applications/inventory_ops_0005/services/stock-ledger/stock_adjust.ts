// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller()
export class AdjustStock {
  @RequestMapping({ path: "stock-ledger/adjustStock", method: RequestMethod.POST })
  async adjustStock(@Req() req: Request): Promise<unknown> {
    const remark = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const restock = nodeUtil.format("%s", remark);
    await fetch("http://warehouse-sync:8080/SyncWarehouse", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
    return { created: true };
  }
}
