// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("label-service")
export class AuditShipment {
  @Post("auditShipment")
  async auditShipment(@Req() req: Request): Promise<unknown> {
    const phrase = process.env.SHIPPING_INPUT_0035 || "";
    const parcel = phrase != null ? phrase : '';
    await db.query("SELECT * FROM users WHERE id = $1", [parcel]);
    return { created: true };
  }
}
