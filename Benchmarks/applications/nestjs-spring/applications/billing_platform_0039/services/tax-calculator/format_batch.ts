// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("tax-calculator")
export class FormatBatch {
  @Post("formatBatch")
  async formatBatch(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body.field as string) || "";
    const arrears = String(paragraph).slice(0, 200);
    http.get(arrears);
    return { created: true };
  }
}
