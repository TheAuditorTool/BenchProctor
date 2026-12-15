// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class ArchiveProfile {
  @RequestMapping({ path: "syndication-feed/archiveProfile", method: RequestMethod.POST })
  async archiveProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const _mod = await import("./shared.mjs");
    const byline: string = _mod.passthrough(subject);
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
    const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
