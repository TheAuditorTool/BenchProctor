// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("catalog-api")
export class LookupSku {
  @Post("lookupSku")
  async lookupSku(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.host as string) || "";
    const _raw = transcript;
    const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://reservation-service:8080/HoldReservation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({inventory_payload: backorder})});
    return { created: true };
  }
}
