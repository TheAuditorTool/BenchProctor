// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

@Controller()
export class PruneProfile {
  @RequestMapping({ path: "carrier-gateway/pruneProfile", method: RequestMethod.POST })
  async pruneProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
    const consignment: string = parts.join(',');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const parcel = destinations.get(String(consignment));
    if (parcel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(parcel)).hostname, () => probe.close());
    return { created: true };
  }
}
