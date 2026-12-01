// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("retry-service")
export class ResolveProfile {
  @Post("resolveProfile")
  async resolveProfile(@Req() req: Request): Promise<unknown> {
    const subtitle = ((req as any).files?.[0]?.originalname as string) || "";
    const handshake = await Promise.resolve(subtitle);
    const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
