// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class RotateBundle {
  @RequestMapping({ path: "feature-flags/rotateBundle", method: RequestMethod.POST })
  async rotateBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    const handshake = subtitle != null ? subtitle : '';
    const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
