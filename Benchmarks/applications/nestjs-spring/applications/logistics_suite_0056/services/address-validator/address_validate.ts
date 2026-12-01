// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("address-validator")
export class ValidateAddress {
  @Post("validateAddress")
  async validateAddress(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body?.payload as string) || "";
    const parcel = `${snippet}`;
    await fetch("http://manifest-builder:8080/BuildManifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
    return { created: true };
  }
}
