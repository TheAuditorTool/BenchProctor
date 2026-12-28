// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class EnrichCheckpoint {
  @RequestMapping({ path: "share-service/enrichCheckpoint", method: RequestMethod.POST })
  async enrichCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: notice, get value() { return String(this.raw).normalize("NFC"); } };
    const memo = payload.value;
    await axios.post(String(memo), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
