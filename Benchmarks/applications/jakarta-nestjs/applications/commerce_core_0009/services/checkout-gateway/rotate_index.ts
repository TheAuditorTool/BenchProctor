// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("checkout-gateway")
export class RotateIndex {
  @Post("rotateIndex/:id")
  async rotateIndex(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.params.id as string) || "";
    const _input = String(paragraph);
    let backorder;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': backorder = _input.normalize('NFC'); break;
      default: backorder = _input; break;
    }
    let _host = "";
    try { _host = new URL(String(backorder)).hostname; } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { throw new ForbiddenException({error:"host not allowed"}); }
    const voucher = backorder;
    const outbound = { method: "get", url: String(voucher), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
