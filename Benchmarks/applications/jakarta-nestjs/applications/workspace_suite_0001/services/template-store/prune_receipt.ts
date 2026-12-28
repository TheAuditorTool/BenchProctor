// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class PruneReceipt {
  @RequestMapping({ path: "template-store/pruneReceipt", method: RequestMethod.POST })
  async pruneReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const fields = new Map([["value", String(passage)]]);
    const heading = fields.get("value") ?? "";
    const outbound = { method: "get", url: String(heading), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
