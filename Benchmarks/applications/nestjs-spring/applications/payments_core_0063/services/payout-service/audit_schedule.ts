// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller()
export class AuditSchedule {
  @Post()
  async auditSchedule(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.authorization as string) || "";
    const ledger = String(transcript).split(",").map((part) => part.trim()).join(",");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const remittance = destinations.get(String(ledger));
    if (remittance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(remittance)).hostname, () => probe.close());
    return { created: true };
  }
}
