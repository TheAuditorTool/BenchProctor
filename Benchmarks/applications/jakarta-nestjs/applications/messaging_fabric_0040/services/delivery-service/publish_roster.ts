// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class PublishRoster {
  @RequestMapping({ path: "delivery-service/publishRoster", method: RequestMethod.POST })
  async publishRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const preface = _requestDoc.value;
    const bulletin = preface != null ? preface : '';
    await axios.head(String(bulletin), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
