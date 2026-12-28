// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

@Controller()
export class PruneDigest {
  @Post()
  async pruneDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const grievance = tagline != null ? tagline : '';
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(grievance)).hostname, () => probe.close());
    return { created: true };
  }
}
