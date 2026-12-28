// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class BuildHeader {
  @RequestMapping({ path: "thumbnail-service/buildHeader", method: RequestMethod.POST })
  async buildHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    let rendition;
    try { rendition = JSON.parse(memo).value || memo; }
    catch (e) { rendition = memo; }
    const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
    await axios.create({ baseURL: String(montage), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
