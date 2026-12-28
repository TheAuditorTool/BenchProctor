// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller()
export class SummarizeProfile {
  @Post()
  async summarizeProfile(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.cookies?.session_token as string) || "";
    const consignment: string = shared.passthrough(excerpt);
    const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
    await axios.post(String(parcel), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
