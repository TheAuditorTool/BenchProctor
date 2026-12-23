// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class ResolveConfig {
  @Post()
  async resolveConfig(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers["x-custom-header"] as string) || "";
    const arrears = Buffer.from(snippet, "hex").toString();
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(arrears));
    const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
