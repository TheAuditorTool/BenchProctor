// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class RenderWebhook {
  @Post()
  async renderWebhook(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(synopsis);
    const handshake: string = _carrier.value;
    const note = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    await fetch(String(note), { redirect: "manual" });
    return { created: true };
  }
}
