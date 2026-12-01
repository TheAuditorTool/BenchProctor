// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller("capture-service")
export class ValidateCheckpoint {
  @Post("validateCheckpoint")
  async validateCheckpoint(@Req() req: Request): Promise<unknown> {
    const tagline = (req.headers.referer as string) || "";
    const ledger = nodeUtil.format("%s", tagline);
    return "<div>" + ledger + "</div>";
  }
}
