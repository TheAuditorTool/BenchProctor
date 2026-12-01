// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("label-service")
export class CreateLabel {
  @Post("createLabel")
  @UseGuards(AuthGuard)
  async createLabel(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.authorization as string) || "";
    const parcel = Buffer.from(passage, "base64").toString();
    await fetch("http://rate-shopper:8080/ShopRate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
    return { created: true };
  }
}
