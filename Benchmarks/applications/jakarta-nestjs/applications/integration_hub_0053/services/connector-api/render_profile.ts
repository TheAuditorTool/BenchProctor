// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("connector-api")
export class RenderProfile {
  @Post("renderProfile/:id")
  async renderProfile(@Req() req: Request): Promise<unknown> {
    const wording = (req.params.id as string) || "";
    const fields = new Map([["value", String(wording)]]);
    const handshake = fields.get("value") ?? "";
    const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    const outbound = { method: "get", url: String(footnote), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
