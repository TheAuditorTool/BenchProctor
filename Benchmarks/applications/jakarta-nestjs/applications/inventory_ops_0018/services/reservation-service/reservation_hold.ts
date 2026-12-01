// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("reservation-service")
export class HoldReservation {
  @Post("holdReservation")
  async holdReservation(@Req() req: Request): Promise<unknown> {
    const notice = req.body.inventory_payload || "";
    nodeSerialize.unserialize(notice);
    return { created: true };
  }
}
