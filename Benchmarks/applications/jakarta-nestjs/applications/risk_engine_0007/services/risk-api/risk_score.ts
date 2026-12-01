// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("risk-api")
export class ScoreRisk {
  @Post("scoreRisk")
  async scoreRisk(@Req() req: Request): Promise<unknown> {
    const caption = req.body.risk_payload || "";
    const outbound = { method: "get", url: String(caption), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
