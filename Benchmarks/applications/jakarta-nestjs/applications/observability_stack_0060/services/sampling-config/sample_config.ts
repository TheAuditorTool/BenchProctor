// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("sampling-config")
export class ConfigureSample {
  @Post("configureSample")
  async configureSample(@Req() req: Request): Promise<unknown> {
    const summary = req.body.telemetry_payload || "";
    const outbound = { method: "get", url: String(summary), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
