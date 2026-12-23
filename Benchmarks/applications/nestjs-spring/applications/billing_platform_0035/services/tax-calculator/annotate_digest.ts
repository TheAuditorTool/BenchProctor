// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class AnnotateDigest {
  @RequestMapping({ path: "tax-calculator/annotateDigest/:id", method: RequestMethod.POST })
  async annotateDigest(@Req() req: Request): Promise<unknown> {
    const subject = (req.params.id as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(subject) });
    const arrears = options.value;
    const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(arrears));
    const outbound = { method: "get", url: String(dunning), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
