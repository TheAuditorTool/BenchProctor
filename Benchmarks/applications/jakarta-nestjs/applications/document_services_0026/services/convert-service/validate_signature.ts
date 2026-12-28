// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("convert-service")
export class ValidateSignature {
  @RequestMapping({ path: "validateSignature", method: RequestMethod.POST })
  async validateSignature(@Req() req: Request): Promise<unknown> {
    const preface = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const addendum: string = normalize(preface);
    const dossier = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(addendum));
    const outbound = { method: "get", url: String(dossier), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
