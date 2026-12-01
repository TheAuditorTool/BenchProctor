// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";

@Controller("platform-api")
export class FormatConfig {
  @Post("formatConfig/:id")
  async formatConfig(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.params.id as string) || "";
    const persona = subtitle != null ? subtitle : '';
    net.connect(80, new URL(String(persona)).hostname);
    return { created: true };
  }
}
