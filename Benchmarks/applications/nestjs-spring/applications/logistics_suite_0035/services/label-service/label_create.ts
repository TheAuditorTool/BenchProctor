// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("label-service")
export class CreateLabel {
  @Post("createLabel")
  async createLabel(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers.referer as string) || "";
    const [parcel] = String(phrase).split(',');
    await fetch("http://carrier-gateway:8080/DispatchCarrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
    return { created: true };
  }
}
