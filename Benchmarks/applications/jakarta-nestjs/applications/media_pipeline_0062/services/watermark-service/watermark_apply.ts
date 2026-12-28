// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("watermark-service")
export class ApplyWatermark {
  @RequestMapping({ path: "applyWatermark", method: RequestMethod.POST })
  async applyWatermark(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.media_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    await axios.post(String(memo), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
