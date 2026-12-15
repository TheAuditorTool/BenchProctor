// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("carrier-gateway")
export class ResolveRecord {
  @Post("resolveRecord")
  async resolveRecord(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["x-custom-header"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const consignment: string = normalize(phrase);
    const outbound = { method: "get", url: String(consignment), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
