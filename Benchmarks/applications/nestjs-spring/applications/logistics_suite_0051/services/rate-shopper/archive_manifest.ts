// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class ArchiveManifest {
  @Post()
  async archiveManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const _mod = await import("./shared.mjs");
    const consignment: string = _mod.passthrough(caption);
    const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
    await fetch(String(parcel), { redirect: "manual" });
    return { created: true };
  }
}
