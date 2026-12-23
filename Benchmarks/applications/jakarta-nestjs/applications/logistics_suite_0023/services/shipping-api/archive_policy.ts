// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class ArchivePolicy {
  @RequestMapping({ path: "shipping-api/archivePolicy", method: RequestMethod.POST })
  async archivePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const _raw = caption;
    const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const consignment = destinations.get(String(parcel));
    if (consignment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(consignment), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
