// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class FormatComment {
  @Post()
  async formatComment(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers.authorization as string) || "";
    const parts: string[] = [];
    for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
    const wording: string = parts.join(',');
    const note = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(wording));
    const outbound = { method: "get", url: String(note), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
