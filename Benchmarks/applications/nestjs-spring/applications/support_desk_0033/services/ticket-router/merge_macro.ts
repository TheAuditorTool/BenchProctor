// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("ticket-router")
export class MergeMacro {
  @Post("mergeMacro")
  async mergeMacro(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers["x-custom-header"] as string) || "";
    const inquiry = Buffer.from(tagline, "hex").toString();
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
    const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
