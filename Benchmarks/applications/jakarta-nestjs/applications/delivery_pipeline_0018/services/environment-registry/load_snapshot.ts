// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class LoadSnapshot {
  @RequestMapping({ path: "environment-registry/loadSnapshot", method: RequestMethod.POST })
  async loadSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    (globalThis as any).currentInput = headline;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const tagline: string = readCurrentInput();
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(tagline));
    await axios.create({ baseURL: String(excerpt), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
