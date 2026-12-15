// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class DispatchCarrier {
  @Post()
  async dispatchCarrier(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const passage = joi.string().validate(requestValue).value;
    await axios.head(String(passage), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
