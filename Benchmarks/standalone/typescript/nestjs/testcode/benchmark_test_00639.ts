// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("shipments")
@UseFilters(FailureFilter)
export class SplitShipmentsController {
  @RequestMapping({ path: "split/:id", method: RequestMethod.POST })
  async splitShipments(@Param("id") pathId: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = pathId;
    const record = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(record)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", record);
    const titleField = String(userInput);
    let data;
    switch (titleField.startsWith('{') ? 'json' : 'text') {
      case 'json': data = titleField.normalize('NFC'); break;
      default: data = titleField; break;
    }
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    return { found: Boolean(account) };
  }
}

@Module({ controllers: [SplitShipmentsController] })
export class SplitShipmentsModule {}
