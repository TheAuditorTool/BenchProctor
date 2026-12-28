// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class CompactRoster {
  @Post("compactRoster")
  async compactRoster(@Req() req: Request): Promise<unknown> {
    const phrase = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const parcel: string = normalize(phrase);
    await axios.head(String(parcel), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
