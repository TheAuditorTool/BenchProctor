// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class ConvertFx {
  @RequestMapping({ path: "fx-service/convertFx", method: RequestMethod.POST })
  async convertFx(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const disbursement = _requestDoc.value;
    return "<div>" + disbursement + "</div>";
  }
}
