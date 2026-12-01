// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("index-builder")
export class ResolveConfig {
  @Post("resolveConfig")
  async resolveConfig(@Req() req: Request): Promise<unknown> {
    const heading = (req.body?.variables?.input as string) || "";
    const transform = (v: string): string => v.trim();
    const addendum: string = transform(heading);
    const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
