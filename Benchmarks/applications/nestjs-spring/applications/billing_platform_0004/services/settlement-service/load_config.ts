// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("settlement-service")
export class LoadConfig {
  @Post("loadConfig")
  async loadConfig(@Req() req: Request): Promise<unknown> {
    const citation = (req.body.multipart_field as string) || "";
    const _mod = await import("./shared.mjs");
    const remittance: string = _mod.passthrough(citation);
    http.get(remittance);
    return { created: true };
  }
}
