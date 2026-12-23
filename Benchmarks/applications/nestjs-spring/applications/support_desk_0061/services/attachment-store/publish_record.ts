// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller()
export class PublishRecord {
  @RequestMapping({ path: "attachment-store/publishRecord", method: RequestMethod.POST })
  async publishRecord(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.authorization as string) || "";
    const inquiry = String(preface).replace(/\u0000/g, "");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(inquiry));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(grievance)).hostname, () => probe.close());
    return { created: true };
  }
}
