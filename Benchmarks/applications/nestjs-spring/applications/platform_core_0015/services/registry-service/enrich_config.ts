// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import axios from "axios";

@Controller("registry-service")
export class EnrichConfig {
  @Post("enrichConfig")
  async enrichConfig(@Req() req: Request): Promise<unknown> {
    const note = (req.body?.multipart_field as string) || "";
    const handshake = nodeUtil.format("%s", note);
    const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
