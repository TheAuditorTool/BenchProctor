// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("payout-service")
export class RotatePayout {
  @Post("rotatePayout")
  async rotatePayout(@Req() req: Request): Promise<unknown> {
    const summary = process.env.PAYMENTS_INPUT_0059 || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const remittance: string = normalize(summary);
    JSON.parse(remittance);
    return { created: true };
  }
}
