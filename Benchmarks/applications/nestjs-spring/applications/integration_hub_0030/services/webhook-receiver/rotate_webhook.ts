// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class RotateWebhook {
  @Post("rotateWebhook")
  async rotateWebhook(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(phrase);
    const paragraph = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    const outbound = { method: "get", url: String(paragraph), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
