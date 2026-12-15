// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("alert-router")
export class PublishRoster {
  @RequestMapping({ path: "publishRoster", method: RequestMethod.POST })
  async publishRoster(@Req() req: Request): Promise<unknown> {
    const notice = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const _input = String(notice);
    let gauge;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': gauge = _input.normalize('NFC'); break;
      default: gauge = _input; break;
    }
    const reportSpecs = jsYaml.loadAll(String(gauge), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
