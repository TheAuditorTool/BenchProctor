// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class RotateHeader {
  @RequestMapping({ path: "tax-calculator/rotateHeader", method: RequestMethod.POST })
  async rotateHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const arrears: string = normalize(subject);
    const dunning = arrears.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + dunning + "</div>";
  }
}
