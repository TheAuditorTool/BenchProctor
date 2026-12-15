// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class FetchCheckpoint {
  @RequestMapping({ path: "stock-ledger/fetchCheckpoint", method: RequestMethod.POST })
  async fetchCheckpoint(@Req() req: Request): Promise<unknown> {
    const notice = (req.body.multipart_field as string) || "";
    const restock = decodeURIComponent(notice);
    const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
    const outbound = { method: "get", url: String(backorder), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
