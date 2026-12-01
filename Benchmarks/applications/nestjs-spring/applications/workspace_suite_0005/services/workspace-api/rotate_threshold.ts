// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("workspace-api")
export class RotateThreshold {
  @Post("rotateThreshold/:id")
  async rotateThreshold(@Req() req: Request): Promise<unknown> {
    const citation = (req.params.id as string) || "";
    const _raw = citation;
    const snippet = (_raw && _raw.length > 0) ? _raw : 'default';
    const outbound = { method: "get", url: String(snippet), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
