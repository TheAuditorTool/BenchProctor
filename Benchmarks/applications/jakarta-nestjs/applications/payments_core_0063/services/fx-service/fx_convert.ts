// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("fx-service")
export class ConvertFx {
  @Post("convertFx")
  async convertFx(@Req() req: Request): Promise<unknown> {
    const disbursement = req.body.payments_payload || "";
    return "<div>" + disbursement + "</div>";
  }
}
