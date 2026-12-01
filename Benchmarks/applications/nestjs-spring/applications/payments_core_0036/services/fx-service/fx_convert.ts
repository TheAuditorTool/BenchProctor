// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("fx-service")
export class ConvertFx {
  @Post("convertFx")
  async convertFx(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const ledger = await Promise.resolve(tagline).then(String);
    await fetch("http://capture-service:8080/SettleCapture", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
    return { created: true };
  }
}
