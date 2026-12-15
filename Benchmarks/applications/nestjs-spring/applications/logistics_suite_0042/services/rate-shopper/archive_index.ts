// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";

@Controller("rate-shopper")
export class ArchiveIndex {
  @RequestMapping({ path: "archiveIndex", method: RequestMethod.POST })
  async archiveIndex(@Req() req: Request): Promise<unknown> {
    const blurb = (await shared.mq.receive("app-events"));
    const consignment = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", blurb);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const parcel = destinations.get(String(consignment));
    if (parcel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await fetch(String(parcel), { redirect: "manual" });
    return { created: true };
  }
}
