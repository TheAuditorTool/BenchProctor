// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller("archive-store")
export class PruneReport {
  @RequestMapping({ path: "pruneReport", method: RequestMethod.POST })
  async pruneReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const _input = String(note);
    let dossier;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': dossier = _input.normalize('NFC'); break;
      default: dossier = _input; break;
    }
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dossier));
    await axios.create({ baseURL: String(addendum), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
