// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("archive-store")
export class EnrichConfig {
  @RequestMapping({ path: "enrichConfig", method: RequestMethod.POST })
  async enrichConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const dossier: string = String(note).split("\n").reduce(function onInput(text: string, line: string, index: number): string { return index === 0 ? line : text + "\n" + line; }, "");
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dossier));
    const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
