// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("macro-service")
export class RotateMacro {
  @RequestMapping({ path: "rotateMacro", method: RequestMethod.POST })
  async rotateMacro(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const grievance = (/^([\s\S]*)$/.exec(String(note)) as RegExpExecArray)[1];
    const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
