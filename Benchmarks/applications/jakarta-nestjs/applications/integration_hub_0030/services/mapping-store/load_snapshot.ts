// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("mapping-store")
export class LoadSnapshot {
  @RequestMapping({ path: "loadSnapshot", method: RequestMethod.POST })
  async loadSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
    const handshake = payload.value;
    const paragraph = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    await axios.post(String(paragraph), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
