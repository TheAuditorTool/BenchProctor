// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { createClient } from "redis";
import axios from "axios";

@Controller("platform-api")
export class EnrichThreshold {
  @RequestMapping({ path: "enrichThreshold", method: RequestMethod.POST })
  async enrichThreshold(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const subject = (await _cache.get("user_data")) || "";
    let persona;
    try { persona = JSON.parse(subject).value || subject; }
    catch (e) { persona = subject; }
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const handshake = destinations.get(String(persona));
    if (handshake === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(handshake), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
