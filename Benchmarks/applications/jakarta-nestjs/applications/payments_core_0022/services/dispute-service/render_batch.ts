// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("dispute-service")
export class RenderBatch {
  @RequestMapping({ path: "renderBatch", method: RequestMethod.POST })
  async renderBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
    const ledger = payload.value;
    const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
    await axios.post(String(disbursement), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
