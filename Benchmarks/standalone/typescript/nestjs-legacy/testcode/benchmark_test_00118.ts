// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as nodeSerialize from "node-serialize";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("collections")
@UseFilters(FailureFilter)
export class NotifyCollectionsController {
  @Post("notify")
  @UseInterceptors(AnyFilesInterceptor())
  async notifyCollections(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const quote = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = quote.value;
    const headingExtent = JSON.parse(data);
    nodeSerialize.serialize(headingExtent);
    return { created: true };
  }
}
