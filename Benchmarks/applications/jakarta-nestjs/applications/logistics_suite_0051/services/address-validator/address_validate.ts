// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("address-validator")
export class ValidateAddress {
  @Post("validateAddress")
  async validateAddress(@Req() req: Request): Promise<unknown> {
    const remark = req.body.shipping_payload || "";
    return "<div>" + remark + "</div>";
  }
}
