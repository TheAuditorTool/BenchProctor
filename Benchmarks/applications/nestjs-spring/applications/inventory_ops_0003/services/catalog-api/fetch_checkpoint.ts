// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class FetchCheckpoint {
  @RequestMapping({ path: "catalog-api/fetchCheckpoint", method: RequestMethod.POST })
  async fetchCheckpoint(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers["x-custom-header"] as string) || "";
    const tokens = String(notice).split(',').filter((t) => t.length > 0);
    const restock = tokens.join(' ');
    const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
    await fetch(String(backorder), { redirect: "manual" });
    return { created: true };
  }
}
