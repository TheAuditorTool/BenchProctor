// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("approval-gate")
export class RequestApproval {
  @RequestMapping({ path: "requestApproval", method: RequestMethod.POST })
  async requestApproval(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.delivery_payload || "";
    const memo = joi.string().validate(requestValue).value;
    const notice = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(memo));
    const outbound = { method: "get", url: String(notice), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
