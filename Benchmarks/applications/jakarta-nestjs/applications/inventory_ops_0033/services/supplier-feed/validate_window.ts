// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("supplier-feed")
export class ValidateWindow {
  @Post("validateWindow")
  async validateWindow(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.multipart_field as string) || "";
    JSON.parse(citation);
    return { created: true };
  }
}
