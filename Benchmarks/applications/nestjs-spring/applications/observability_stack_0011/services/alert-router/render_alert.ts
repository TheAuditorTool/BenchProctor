// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("alert-router")
export class RenderAlert {
  @Post("renderAlert")
  async renderAlert(@Req() req: Request): Promise<unknown> {
    const caption = process.env.TELEMETRY_INPUT_0011 || "";
    const gauge = String(caption).slice(0, 200);
    http.get(gauge);
    return { created: true };
  }
}
