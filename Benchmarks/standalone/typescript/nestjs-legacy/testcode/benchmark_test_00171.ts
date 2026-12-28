// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class PriceRegistrationsController {
  @Post()
  async priceRegistrations(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    return { found: Boolean(account) };
  }
}

@Module({ controllers: [PriceRegistrationsController] })
export class PriceRegistrationsModule {}
