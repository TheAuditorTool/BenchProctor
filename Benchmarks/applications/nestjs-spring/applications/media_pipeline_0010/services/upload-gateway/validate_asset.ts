// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller("upload-gateway")
export class ValidateAsset {
  @RequestMapping({ path: "validateAsset", method: RequestMethod.POST })
  async validateAsset(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
    const rendition = options.value;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const montage = destinations.get(String(rendition));
    if (montage === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(montage);
    return { created: true };
  }
}
