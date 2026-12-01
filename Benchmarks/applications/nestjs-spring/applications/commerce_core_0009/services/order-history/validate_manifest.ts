// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("order-history")
export class ValidateManifest {
  @Post("validateManifest")
  async validateManifest(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body?.field as string) || "";
    const backorder = String(paragraph).slice(0, 200);
    JSON.parse(backorder);
    return { created: true };
  }
}
