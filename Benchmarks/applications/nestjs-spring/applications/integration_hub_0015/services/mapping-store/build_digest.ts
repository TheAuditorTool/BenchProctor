// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class BuildDigest {
  @RequestMapping({ path: "mapping-store/buildDigest", method: RequestMethod.POST })
  async buildDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    let handshake;
    try { handshake = JSON.parse(note).value || note; }
    catch (e) { handshake = note; }
    const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
