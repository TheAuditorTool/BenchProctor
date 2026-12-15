// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class LookupSku {
  @RequestMapping({ path: "catalog-api/lookupSku", method: RequestMethod.POST })
  async lookupSku(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.referer as string) || "";
    const restock = String(notice).split(/[ \t]+/).join(" ");
    await fetch("http://stock-ledger:8080/AdjustStock", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: restock})});
    return { created: true };
  }
}
