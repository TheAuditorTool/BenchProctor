// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

@Controller("approval-gate")
export class VerifyIndex {
  @RequestMapping({ path: "verifyIndex", method: RequestMethod.POST })
  async verifyIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const payload = { raw: headline, get value() { return String(this.raw).normalize("NFC"); } };
    const blurb = payload.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const notice = destinations.get(String(blurb));
    if (notice === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(notice)).hostname, () => probe.close());
    return { created: true };
  }
}
