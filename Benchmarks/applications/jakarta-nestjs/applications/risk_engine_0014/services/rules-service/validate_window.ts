// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("rules-service")
export class ValidateWindow {
  @RequestMapping({ path: "validateWindow", method: RequestMethod.POST })
  async validateWindow(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers["x-custom-header"] as string) || "";
    const formText = String(summary);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const grievance = formData.payload;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const verdict = destinations.get(String(grievance));
    if (verdict === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(verdict), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
