// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("config-service")
export class FormatReport {
  @Post("formatReport")
  async formatReport(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-custom-header"] as string) || "";
    (globalThis as any).currentInput = transcript;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const persona: string = readCurrentInput();
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const handshake = destinations.get(String(persona));
    if (handshake === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(handshake), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
