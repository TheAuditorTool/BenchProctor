// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller("order-api")
export class AuditOrder {
  @Post("auditOrder")
  async auditOrder(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-forwarded-for"] as string) || "";
    const voucher = nodeUtil.format("%s", transcript);
    return "<div>" + voucher + "</div>";
  }
}
