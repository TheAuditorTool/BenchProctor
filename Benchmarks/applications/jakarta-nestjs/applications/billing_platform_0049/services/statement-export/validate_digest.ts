// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller()
export class ValidateDigest {
  @Post()
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const citation = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const payload = { raw: citation, get value() { return String(this.raw).normalize("NFC"); } };
    const dunning = payload.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const remittance = destinations.get(String(dunning));
    if (remittance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(remittance)).hostname, () => probe.close());
    return { created: true };
  }
}
