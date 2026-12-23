// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class BuildThreshold {
  @RequestMapping({ path: "carrier-gateway/buildThreshold", method: RequestMethod.POST })
  async buildThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const footnote = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const consignment: string = normalize(footnote);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const parcel = destinations.get(String(consignment));
    if (parcel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(parcel), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
