// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("watermark-service")
export class ApplyWatermark {
  @Post("applyWatermark")
  async applyWatermark(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.variables?.input as string) || "";
    await fetch("http://caption-service:8080/ExtractCaption", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: phrase})});
    return { created: true };
  }
}
