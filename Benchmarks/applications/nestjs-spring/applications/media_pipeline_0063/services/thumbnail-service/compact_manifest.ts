// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class CompactManifest {
  @RequestMapping({ path: "thumbnail-service/compactManifest", method: RequestMethod.POST })
  async compactManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const chunks: string[] = [];
    chunks.push(String(snippet));
    const montage = chunks.join("");
    await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
