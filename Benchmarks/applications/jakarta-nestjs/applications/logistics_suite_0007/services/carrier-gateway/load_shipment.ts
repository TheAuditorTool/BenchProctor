// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class LoadShipment {
  @RequestMapping({ path: "carrier-gateway/loadShipment", method: RequestMethod.POST })
  async loadShipment(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body?.field as string) || "";
    let consignment;
    try { consignment = JSON.parse(footnote).value || footnote; }
    catch (e) { consignment = footnote; }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const parcel = destinations.get(String(consignment));
    if (parcel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(parcel), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
