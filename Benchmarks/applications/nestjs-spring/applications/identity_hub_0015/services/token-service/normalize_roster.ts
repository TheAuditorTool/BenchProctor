// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("token-service")
export class NormalizeRoster {
  @RequestMapping({ path: "normalizeRoster", method: RequestMethod.POST })
  async normalizeRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const citation = _boundInput.success ? _boundInput.data : requestValue;
    const received = { value: String(citation), receivedAt: Date.now() };
    const { value: persona } = received;
    const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
