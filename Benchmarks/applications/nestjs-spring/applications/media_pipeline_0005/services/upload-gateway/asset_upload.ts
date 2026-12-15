// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller()
export class UploadAsset {
  @Post()
  @UseGuards(AuthGuard)
  async uploadAsset(@Req() req: Request): Promise<unknown> {
    const footnote = (req.query.id as string) || "";
    const montage = String(footnote).split(/[ \t]+/).join(" ");
    await fetch("http://watermark-service:8080/ApplyWatermark", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
