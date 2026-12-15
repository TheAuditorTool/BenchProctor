// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("customs-service")
export class LoadCheckpoint {
  @RequestMapping({ path: "loadCheckpoint", method: RequestMethod.POST })
  async loadCheckpoint(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body.field as string) || "";
    const parts: string[] = [];
    for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
    const parcel: string = parts.join(',');
    const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
    await axios.create({ baseURL: String(consignment), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
