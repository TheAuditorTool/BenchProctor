// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("transcode-service")
export class ResolveReceipt {
  @RequestMapping({ path: "resolveReceipt", method: RequestMethod.POST })
  async resolveReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const _mod = await import("./shared.mjs");
    const montage: string = _mod.passthrough(remark);
    await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
