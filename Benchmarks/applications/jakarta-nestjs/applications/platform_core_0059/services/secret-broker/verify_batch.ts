// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("secret-broker")
export class VerifyBatch {
  @RequestMapping({ path: "verifyBatch", method: RequestMethod.POST })
  async verifyBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const summary = _boundInput.success ? _boundInput.data : requestValue;
    const handshake = String(summary).replace(/\u0000/g, "");
    const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
