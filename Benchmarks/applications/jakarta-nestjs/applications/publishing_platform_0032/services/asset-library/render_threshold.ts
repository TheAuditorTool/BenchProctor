// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("asset-library")
export class RenderThreshold {
  @Post("renderThreshold/:id")
  async renderThreshold(@Req() req: Request): Promise<unknown> {
    const subject = (req.params.id as string) || "";
    const chunks: string[] = [];
    chunks.push(String(subject));
    const byline = chunks.join("");
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
    await axios.post(String(addendum), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
