// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RenderSchedule {
  @Post()
  async renderSchedule(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-custom-header"] as string) || "";
    const _mod = await import("./shared.mjs");
    const remittance: string = _mod.passthrough(paragraph);
    const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    await fetch(String(dunning), { redirect: "manual" });
    return { created: true };
  }
}
