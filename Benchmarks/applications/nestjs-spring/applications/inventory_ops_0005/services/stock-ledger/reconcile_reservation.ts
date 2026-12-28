// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as nodeUtil from "util";

@Controller()
export class ReconcileReservation {
  @RequestMapping({ path: "stock-ledger/reconcileReservation", method: RequestMethod.POST })
  async reconcileReservation(@Req() req: Request): Promise<unknown> {
    const remark = (req.body.field as string) || "";
    const restock = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", remark);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const backorder = destinations.get(String(restock));
    if (backorder === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(backorder)).hostname, () => probe.close());
    return { created: true };
  }
}
