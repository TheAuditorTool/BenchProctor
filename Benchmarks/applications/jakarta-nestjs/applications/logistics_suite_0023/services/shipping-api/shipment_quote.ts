// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class QuoteShipment {
  @RequestMapping({ path: "shipping-api/quoteShipment", method: RequestMethod.POST })
  async quoteShipment(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    await axios.create({ baseURL: String(headline), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
