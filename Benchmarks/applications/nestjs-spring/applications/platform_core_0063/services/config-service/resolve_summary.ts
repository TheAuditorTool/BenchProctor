// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("config-service")
export class ResolveSummary {
  @Post("resolveSummary")
  async resolveSummary(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.cookies?.session_token as string) || "";
    let persona: string = '';
    const onInput = (v: string): void => { persona = v; };
    onInput(subtitle);
    const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
