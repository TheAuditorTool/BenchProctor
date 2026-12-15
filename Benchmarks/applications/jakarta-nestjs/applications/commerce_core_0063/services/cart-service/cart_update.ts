// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class UpdateCart {
  @RequestMapping({ path: "cart-service/updateCart", method: RequestMethod.POST })
  async updateCart(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.orders_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    await axios.head(String(passage), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
