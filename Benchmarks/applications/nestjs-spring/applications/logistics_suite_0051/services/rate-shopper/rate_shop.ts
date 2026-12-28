// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ShopRate {
  @Post()
  async shopRate(@Req() req: Request): Promise<unknown> {
    const caption = (req.body?.variables?.input as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(caption) });
    const consignment = options.value;
    await fetch("http://address-validator:8080/ValidateAddress", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
    return { created: true };
  }
}
