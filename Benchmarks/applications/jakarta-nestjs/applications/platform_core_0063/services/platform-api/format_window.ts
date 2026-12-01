// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("platform-api")
export class FormatWindow {
  @Post("formatWindow")
  async formatWindow(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body.payload as string) || "";
    const _raw = subtitle;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    JSON.parse(persona);
    return { created: true };
  }
}
