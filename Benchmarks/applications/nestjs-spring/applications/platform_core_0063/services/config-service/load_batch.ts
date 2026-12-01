// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("config-service")
export class LoadBatch {
  @Post("loadBatch")
  async loadBatch(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.origin as string) || "";
    const payload = { get value() { return subtitle; } };
    const persona = payload.value;
    JSON.parse(persona);
    return { created: true };
  }
}
