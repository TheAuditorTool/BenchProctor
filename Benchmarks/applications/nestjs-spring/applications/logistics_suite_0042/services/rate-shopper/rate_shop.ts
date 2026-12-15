// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("rate-shopper")
export class ShopRate {
  @RequestMapping({ path: "shopRate", method: RequestMethod.POST })
  async shopRate(@Req() req: Request): Promise<unknown> {
    const blurb = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    await fetch("http://manifest-builder:8080/BuildManifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: blurb})});
    return { created: true };
  }
}
