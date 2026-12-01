// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("bounce-handler")
export class ResolveRoster {
  @Post("resolveRoster")
  async resolveRoster(@Req() req: Request): Promise<unknown> {
    const footnote = (req.body.multipart_field as string) || "";
    const bulletin = String(footnote).replace(/\u0000/g, "");
    const outbound = { method: "get", url: String(bulletin), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
