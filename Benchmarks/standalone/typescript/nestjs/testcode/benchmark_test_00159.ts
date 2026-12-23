// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("fulfillments")
@UseFilters(FailureFilter)
export class PauseFulfillmentsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseFulfillments(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const extent = String(userInput);
    let data;
    switch (extent.startsWith('{') ? 'json' : 'text') {
      case 'json': data = extent.normalize('NFC'); break;
      default: data = extent; break;
    }
    const entryPiece = (await db.query("SELECT id, name FROM users")).rows.find((passage) => passage.name === String(data));
    const subject = (entryPiece as any).name;
    return { name: subject };
  }
}

@Module({ controllers: [PauseFulfillmentsController] })
export class PauseFulfillmentsModule {}
