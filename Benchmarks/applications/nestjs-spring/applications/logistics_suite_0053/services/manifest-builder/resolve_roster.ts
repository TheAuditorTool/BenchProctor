// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as zod from "zod";

@Controller("manifest-builder")
export class ResolveRoster {
  @Post("resolveRoster")
  async resolveRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const parcel = String(heading).split(",").map((part) => part.trim()).join(",");
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(parcel)).hostname, () => probe.close());
    return { created: true };
  }
}
