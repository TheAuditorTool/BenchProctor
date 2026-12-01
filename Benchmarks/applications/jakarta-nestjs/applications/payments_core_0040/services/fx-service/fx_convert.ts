// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("fx-service")
export class ConvertFx {
  @Post("convertFx")
  async convertFx(@Req() req: Request): Promise<unknown> {
    const remittance = req.body.payments_payload || "";
    return shared.escapeHtml(remittance);
  }
}
