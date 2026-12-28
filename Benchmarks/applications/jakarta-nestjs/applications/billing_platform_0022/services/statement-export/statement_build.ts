// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("statement-export")
export class BuildStatement {
  @RequestMapping({ path: "buildStatement", method: RequestMethod.POST })
  async buildStatement(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const dunning = _requestDoc.value;
    const outbound = { method: "get", url: String(dunning), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
