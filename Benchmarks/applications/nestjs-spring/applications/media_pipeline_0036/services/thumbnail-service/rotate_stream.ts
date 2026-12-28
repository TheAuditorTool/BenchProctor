// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("thumbnail-service")
export class RotateStream {
  @RequestMapping({ path: "rotateStream", method: RequestMethod.POST })
  async rotateStream(@Req() req: Request): Promise<unknown> {
    const paragraph = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const montage = paragraph != null ? paragraph : '';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const rendition = destinations.get(String(montage));
    if (rendition === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
