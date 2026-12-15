// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class RaiseEscalation {
  @RequestMapping({ path: "escalation-service/raiseEscalation", method: RequestMethod.POST })
  async raiseEscalation(@Req() req: Request): Promise<unknown> {
    const transcript = req.body.support_payload || "";
    const outbound = { method: "get", url: String(transcript), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
