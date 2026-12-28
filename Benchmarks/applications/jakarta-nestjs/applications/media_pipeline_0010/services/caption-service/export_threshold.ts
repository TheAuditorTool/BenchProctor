// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class ExportThreshold {
  @Post()
  async exportThreshold(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["x-forwarded-host"] as string) || "";
    const text: string = String(phrase);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const rendition: string = collected.join('');
    const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
    const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
