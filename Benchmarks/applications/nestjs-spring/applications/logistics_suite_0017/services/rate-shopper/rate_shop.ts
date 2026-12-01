// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("rate-shopper")
export class ShopRate {
  @Post("shopRate")
  async shopRate(@Req() req: Request): Promise<unknown> {
    const heading = ((req as any).file?.originalname as string) || "";
    const [parcel] = String(heading).split(',');
    await fetch("http://manifest-builder:8080/BuildManifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
    return { created: true };
  }
}
