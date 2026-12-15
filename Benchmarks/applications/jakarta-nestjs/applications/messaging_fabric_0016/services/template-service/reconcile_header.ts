// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class ReconcileHeader {
  @Post(":id")
  async reconcileHeader(@Req() req: Request): Promise<unknown> {
    const transcript = (req.params.id as string) || "";
    const bulletin = decodeURIComponent(transcript);
    const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
    const outbound = { method: "get", url: String(caption), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
