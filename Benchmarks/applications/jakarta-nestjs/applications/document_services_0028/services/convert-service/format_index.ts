// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class FormatIndex {
  @RequestMapping({ path: "convert-service/formatIndex", method: RequestMethod.POST })
  async formatIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const formText = String(note);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const addendum = formData.payload;
    const _record = JSON.parse(addendum);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
