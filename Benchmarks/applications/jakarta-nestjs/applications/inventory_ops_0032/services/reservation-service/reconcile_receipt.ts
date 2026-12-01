// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("reservation-service")
export class ReconcileReceipt {
  @Post("reconcileReceipt/:id")
  async reconcileReceipt(@Req() req: Request): Promise<unknown> {
    const preface = (req.params.id as string) || "";
    const [backorder] = String(preface).split(',');
    let _host = "";
    try { _host = new URL(String(backorder)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const restock = backorder;
    const outbound = { method: "get", url: String(restock), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
