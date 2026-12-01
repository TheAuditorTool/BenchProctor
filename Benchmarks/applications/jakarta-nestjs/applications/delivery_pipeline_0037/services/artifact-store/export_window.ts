// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("artifact-store")
export class ExportWindow {
  @Post("exportWindow")
  async exportWindow(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body?.payload as string) || "";
    const summary = synopsis != null ? synopsis : '';
    JSON.parse(summary);
    return { created: true };
  }
}
