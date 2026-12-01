// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("watermark-service")
export class ApplyWatermark {
  @Post("applyWatermark")
  async applyWatermark(@Req() req: Request): Promise<unknown> {
    const transcript = req.body.media_payload || "";
    const outbound = { method: "get", url: String(transcript), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
