// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller({ path: "shipping-api", scope: Scope.DEFAULT })
export class ValidateHeader {
  @Post("validateHeader")
  async validateHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(excerpt);
    let consignment;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': consignment = _input.normalize('NFC'); break;
      default: consignment = _input; break;
    }
    const reportSpec = jsYaml.load(String(consignment), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
