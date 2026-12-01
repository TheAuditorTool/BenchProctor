// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("dispute-service")
export class OpenDispute {
  @Post("openDispute")
  async openDispute(@Req() req: Request): Promise<unknown> {
    const note = (req.body.field as string) || "";
    const _raw = note;
    const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://fx-service:8080/ConvertFx", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
    return { created: true };
  }
}
