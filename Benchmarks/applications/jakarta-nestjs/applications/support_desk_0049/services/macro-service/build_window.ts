// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("macro-service")
export class BuildWindow {
  @RequestMapping({ path: "buildWindow", method: RequestMethod.POST })
  async buildWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const inquiry = (await Promise.all(String(passage).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
    const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(inquiry));
    await axios.post(String(grievance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
