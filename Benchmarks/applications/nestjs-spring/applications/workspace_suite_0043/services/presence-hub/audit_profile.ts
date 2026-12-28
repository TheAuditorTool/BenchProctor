// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller()
export class AuditProfile {
  @RequestMapping({ path: "presence-hub/auditProfile", method: RequestMethod.POST })
  async auditProfile(@Req() req: Request): Promise<unknown> {
    const note = (await shared.mq.receive("app-events"));
    const [footnote] = String(note).split(',');
    const phrase = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(footnote));
    const outbound = { method: "get", url: String(phrase), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
