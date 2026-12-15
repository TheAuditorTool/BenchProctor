// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller("deploy-service")
export class EnrichApproval {
  @RequestMapping({ path: "enrichApproval", method: RequestMethod.POST })
  async enrichApproval(@Req() req: Request): Promise<unknown> {
    const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const payload = { raw: synopsis, get value() { return String(this.raw).normalize("NFC"); } };
    const citation = payload.value;
    const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(citation));
    const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
