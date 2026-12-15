// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("secret-broker")
export class RenderThreshold {
  @RequestMapping({ path: "renderThreshold", method: RequestMethod.POST })
  async renderThreshold(@Req() req: Request): Promise<unknown> {
    const transcript = (req.cookies?.session_token as string) || "";
    const payload = { raw: transcript, get value() { return String(this.raw).normalize("NFC"); } };
    const persona = payload.value;
    await axios.post(String(persona), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
