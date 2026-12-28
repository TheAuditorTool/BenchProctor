// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("manifest-builder")
export class ReconcileShipment {
  @RequestMapping({ path: "reconcileShipment", method: RequestMethod.POST })
  async reconcileShipment(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body.multipart_field as string) || "";
    const chunks: string[] = [];
    chunks.push(String(phrase));
    const parcel = chunks.join("");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const consignment = destinations.get(String(parcel));
    if (consignment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(consignment), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
