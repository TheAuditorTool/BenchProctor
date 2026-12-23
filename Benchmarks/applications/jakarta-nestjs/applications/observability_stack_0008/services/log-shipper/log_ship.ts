// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller("log-shipper")
export class ShipLog {
  @RequestMapping({ path: "shipLog", method: RequestMethod.POST })
  async shipLog(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.telemetry_payload || "";
    const footnote = joi.string().validate(requestValue).value;
    http.get(footnote);
    return { created: true };
  }
}
