// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("label-service")
export class CreateLabel {
  @Post("createLabel")
  async createLabel(@Req() req: Request): Promise<unknown> {
    const subject = (req.body.payload as string) || "";
    const parcel = `${subject}`;
    await fetch("http://manifest-builder:8080/BuildManifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
    return { created: true };
  }
}
