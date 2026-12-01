// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("mapping-store")
export class MapField {
  @Post("mapField")
  async mapField(@Req() req: Request): Promise<unknown> {
    const quotation = req.body.integrations_payload || "";
    return "<div>" + quotation + "</div>";
  }
}
