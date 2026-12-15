// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class AdjustStock {
  @RequestMapping({ path: "stock-ledger/adjustStock", method: RequestMethod.POST })
  async adjustStock(@Req() req: Request): Promise<unknown> {
    const citation = req.body.inventory_payload || "";
    const outbound = { method: "get", url: String(citation), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
