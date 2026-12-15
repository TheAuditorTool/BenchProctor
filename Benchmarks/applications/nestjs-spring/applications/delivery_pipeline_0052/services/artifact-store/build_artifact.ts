// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class BuildArtifact {
  @RequestMapping({ path: "artifact-store/buildArtifact", method: RequestMethod.POST })
  async buildArtifact(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    let citation;
    try { citation = JSON.parse(synopsis).value || synopsis; }
    catch (e) { citation = synopsis; }
    const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(citation));
    await axios.post(String(preface), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
