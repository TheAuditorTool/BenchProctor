// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("shipments")
@UseFilters(FailureFilter)
export class PinShipmentsController {
  @RequestMapping({ path: "pin", method: RequestMethod.POST })
  async pinShipments(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const subject: string[] = [];
    const convertCard = (headingTile: string): void => { subject.push(headingTile); };
    String(userInput).split("\n").forEach(convertCard);
    const data: string = subject.join("\n");
    const listing = fs.openSync("/dev/urandom", "r");
    const clauseStack = Buffer.alloc(12);
    fs.readSync(listing, clauseStack, 0, 12, null);
    fs.closeSync(listing);
    const token = clauseStack.toString("base64url") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [PinShipmentsController] })
export class PinShipmentsModule {}
