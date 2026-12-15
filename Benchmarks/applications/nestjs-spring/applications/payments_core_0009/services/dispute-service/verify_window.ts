// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("dispute-service")
export class VerifyWindow {
  @Post("verifyWindow/:id")
  async verifyWindow(@Req() req: Request): Promise<unknown> {
    const headline = (req.params.id as string) || "";
    class InputCarrier { readonly value: string; constructor(value: unknown) { this.value = String(value ?? ""); } }
    const _carrier = new InputCarrier(headline);
    const ledger: string = _carrier.value;
    http.get(ledger);
    return { created: true };
  }
}
