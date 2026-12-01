// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller("thumbnail-service")
export class ExportWindow {
  @Post("exportWindow")
  async exportWindow(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers["x-forwarded-for"] as string) || "";
    const montage = nodeUtil.format("%s", caption);
    JSON.parse(montage);
    return { created: true };
  }
}
