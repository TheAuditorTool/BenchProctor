// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("audit-log")
export class LoadLedger {
  @Post("loadLedger")
  async loadLedger(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const persona: string = transform(excerpt);
    http.get(persona);
    return { created: true };
  }
}
