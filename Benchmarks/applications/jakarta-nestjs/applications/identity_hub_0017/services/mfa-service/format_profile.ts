// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class FormatProfile {
  @RequestMapping({ path: "mfa-service/formatProfile", method: RequestMethod.POST })
  async formatProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const persona = String(notice).replace(/\u0000/g, "");
    const subject = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    const outbound = { method: "get", url: String(subject), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
