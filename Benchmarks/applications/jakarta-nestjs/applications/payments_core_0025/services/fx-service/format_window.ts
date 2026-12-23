// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class FormatWindow {
  @RequestMapping({ path: "fx-service/formatWindow", method: RequestMethod.POST })
  async formatWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const formText = String(headline);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const ledger = formData.payload;
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
    http.get(remittance);
    return { created: true };
  }
}
