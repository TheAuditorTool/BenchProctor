// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

@Controller("syndication-feed")
export class PruneSummary {
  @Post("pruneSummary/:id")
  async pruneSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const byline = String(transcript).split(/[ \t]+/).join(" ");
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(byline)).hostname, () => probe.close());
    return { created: true };
  }
}
