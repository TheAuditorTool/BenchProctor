// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

@Controller({ path: "label-service", scope: Scope.DEFAULT })
export class SummarizeReport {
  @Post("summarizeReport/:id")
  async summarizeReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const parcel = (/^([\s\S]*)$/.exec(String(phrase)) as RegExpExecArray)[1];
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(parcel)).hostname, () => probe.close());
    return { created: true };
  }
}
