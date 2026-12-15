// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller()
export class LoadHeader {
  @RequestMapping({ path: "reservation-service/loadHeader", method: RequestMethod.POST })
  async loadHeader(@Req() req: Request): Promise<unknown> {
    const blurb = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(blurb));
    http.get(backorder);
    return { created: true };
  }
}
