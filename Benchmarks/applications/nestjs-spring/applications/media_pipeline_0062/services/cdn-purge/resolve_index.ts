// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("cdn-purge")
export class ResolveIndex {
  @Post("resolveIndex")
  async resolveIndex(@Req() req: Request): Promise<unknown> {
    const passage = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const rendition = passage != null ? passage : '';
    await axios.head(String(rendition), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
