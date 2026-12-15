// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import axios from "axios";

@Controller()
export class ResolveBatch {
  @RequestMapping({ path: "address-validator/resolveBatch", method: RequestMethod.POST })
  async resolveBatch(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.multipart_field as string) || "";
    const parcel = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", tagline);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const consignment = destinations.get(String(parcel));
    if (consignment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(consignment), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
