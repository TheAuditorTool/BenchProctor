// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("upload-gateway")
export class CompactSchedule {
  @Post("compactSchedule")
  async compactSchedule(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.host as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const montage: string = normalize(citation);
    const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
