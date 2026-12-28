// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("stores")
@UseFilters(FailureFilter)
export class ReconcileStoresController {
  @Post("reconcile")
  async reconcileStores(@Headers("x-forwarded-for") xff: string, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const sheet = String(expandedQuery ?? "true");
    const elementUnit = ["true", "1", "yes", "on"].includes(String(sheet).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", elementUnit);
    const tile = new Map([["value", String(userInput)]]);
    const data = tile.get("value") ?? "";
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const userNode = xpath.select1("//user[name='" + data + "']", usersDoc);
    return { found: Boolean(userNode) };
  }
}
