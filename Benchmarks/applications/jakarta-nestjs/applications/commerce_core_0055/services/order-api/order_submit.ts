// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class PlaceOrder {
  @Post()
  async placeOrder(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.orders_payload || "";
    const memo = joi.string().validate(requestValue).value;
    await axios.head(String(memo), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
