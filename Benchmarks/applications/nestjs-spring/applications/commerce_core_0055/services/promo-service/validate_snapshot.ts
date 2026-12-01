// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("promo-service")
export class ValidateSnapshot {
  @Post("validateSnapshot")
  async validateSnapshot(@Req() req: Request): Promise<unknown> {
    const transcript = process.env.ORDERS_INPUT_0055 || "";
    (globalThis as any).lastRequestValue = transcript;
    const backorder: string = (globalThis as any).lastRequestValue;
    let _host = "";
    try { _host = new URL(String(backorder)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const voucher = backorder;
    const outbound = { method: "get", url: String(voucher), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
