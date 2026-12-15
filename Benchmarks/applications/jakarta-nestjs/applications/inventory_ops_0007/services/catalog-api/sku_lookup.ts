// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class LookupSku {
  @RequestMapping({ path: "catalog-api/lookupSku", method: RequestMethod.POST })
  async lookupSku(@Req() req: Request): Promise<unknown> {
    const passage = req.body.inventory_payload || "";
    return "<div>" + passage + "</div>";
  }
}
