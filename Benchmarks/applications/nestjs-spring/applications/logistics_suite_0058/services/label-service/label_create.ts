// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "label-service", scope: Scope.DEFAULT })
export class CreateLabel {
  @Post("createLabel")
  async createLabel(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body as string) || "";
    const tokens = String(phrase).split(',').filter((t) => t.length > 0);
    const parcel = tokens.join(' ');
    await fetch("http://carrier-gateway:8080/DispatchCarrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
    return { created: true };
  }
}
