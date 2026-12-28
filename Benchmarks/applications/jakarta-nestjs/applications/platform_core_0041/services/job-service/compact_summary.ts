// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class CompactSummary {
  @Post()
  async compactSummary(@Req() req: Request): Promise<unknown> {
    const passage = (req.body.field as string) || "";
    const _raw = passage;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await axios.create({ baseURL: String(handshake), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
